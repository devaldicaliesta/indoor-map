using System.ComponentModel;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Interop;
using System.Windows.Media;
using System.Windows.Threading;
using InfoPointShell.Core;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.Wpf;

namespace InfoPointShell;

/// <summary>
/// Jendela layar penuh yang tidak bisa ditutup pengunjung. Satu-satunya jalan keluar adalah
/// Ctrl+Alt+Shift+Q dari keyboard teknisi; selain itu watchdog menyalakannya lagi.
/// </summary>
internal sealed class MainWindow : Window
{
    private static readonly TimeSpan RetryEvery = TimeSpan.FromSeconds(15);
    private const int WmSysCommand = 0x0112;
    private static readonly HashSet<int> BlockedSystemCommands = [ScSize, ScMove, ScMinimize, ScMouseMenu, ScKeyMenu];
    private const int ScSize = 0xF000;
    private const int ScMove = 0xF010;
    private const int ScMinimize = 0xF020;
    private const int ScMouseMenu = 0xF090;
    private const int ScKeyMenu = 0xF100;
    private const string BlockMouseHistoryButtons =
        "addEventListener('mouseup', (e) => { if (e.button > 2) e.preventDefault(); }, true);";

    private readonly ShellConfig config;
    private readonly WebView2 webView = new();
    private readonly TextBlock notice = new()
    {
        Foreground = Brushes.White,
        FontSize = 28,
        TextAlignment = TextAlignment.Center,
        TextWrapping = TextWrapping.Wrap,
        HorizontalAlignment = HorizontalAlignment.Center,
        VerticalAlignment = VerticalAlignment.Center,
        Margin = new Thickness(48),
        Visibility = Visibility.Collapsed,
    };
    private readonly DispatcherTimer retry;
    private bool exiting;
    private bool loadedOnce;

    public MainWindow(ShellConfig config)
    {
        this.config = config;
        Title = "Info Point";
        WindowStyle = WindowStyle.None;
        ResizeMode = ResizeMode.NoResize;
        WindowState = WindowState.Maximized;
        Topmost = true;
        // ShowInTaskbar tetap true: jendela tanpa tombol taskbar diberi owner tersembunyi, sehingga
        // Process.MainWindowHandle kosong dan watchdog tidak bisa mendeteksi jendela macet.
        ShowInTaskbar = true;
        Background = Brushes.Black;

        var root = new Grid();
        root.Children.Add(webView);
        root.Children.Add(notice);
        Content = root;

        retry = new DispatcherTimer { Interval = RetryEvery };
        retry.Tick += (_, _) => Retry();
        PreviewKeyDown += OnPreviewKeyDown;
        Closing += OnClosing;
        SourceInitialized += OnSourceInitialized;
        Loaded += async (_, _) => await StartAsync();
    }

    private async Task StartAsync()
    {
        Power.KeepDisplayOn();
        try
        {
            var environment = await CoreWebView2Environment.CreateAsync(null, Paths.WebViewData);
            await webView.EnsureCoreWebView2Async(environment);
        }
        catch (WebView2RuntimeNotFoundException)
        {
            // Tetap tampil (bukan crash) agar watchdog tidak berputar; teknisi perlu memasang runtime.
            ShowNotice("Microsoft Edge WebView2 Runtime belum terpasang.\nPasang dari https://go.microsoft.com/fwlink/p/?LinkId=2124703 lalu nyalakan ulang.");
            Log.Write("WebView2 Runtime tidak ditemukan.");
            return;
        }
        Lockdown(webView.CoreWebView2);
        await webView.CoreWebView2.AddScriptToExecuteOnDocumentCreatedAsync(BlockMouseHistoryButtons);
        webView.NavigationCompleted += OnNavigationCompleted;
        webView.CoreWebView2.ProcessFailed += OnProcessFailed;
        Log.Write($"Membuka {config.Url.AbsoluteUri}");
        webView.CoreWebView2.Navigate(config.Url.AbsoluteUri);
    }

    private void Lockdown(CoreWebView2 core)
    {
        var settings = core.Settings;
        settings.AreDefaultContextMenusEnabled = false;
        settings.AreDevToolsEnabled = false;
        settings.AreBrowserAcceleratorKeysEnabled = false;
        settings.IsStatusBarEnabled = false;
        settings.IsZoomControlEnabled = false;
        // Pinch dan geser ditangani peta sendiri; zoom halaman atau kembali ke halaman sebelumnya
        // akan merusak tata letak Info Point.
        settings.IsPinchZoomEnabled = false;
        settings.IsSwipeNavigationEnabled = false;
        settings.IsGeneralAutofillEnabled = false;
        settings.IsPasswordAutosaveEnabled = false;

        core.NavigationStarting += (_, e) =>
        {
            if (Uri.TryCreate(e.Uri, UriKind.Absolute, out var target) && config.Allows(target)) return;
            Log.Write($"Navigasi keluar origin ditolak: {e.Uri}");
            e.Cancel = true;
        };
        core.NewWindowRequested += (_, e) =>
        {
            e.Handled = true;
            if (Uri.TryCreate(e.Uri, UriKind.Absolute, out var target) && config.IsInfoPoint(target))
                core.Navigate(target.AbsoluteUri);
            else
                Log.Write($"Jendela baru ditolak: {e.Uri}");
        };
        core.DownloadStarting += (_, e) => e.Cancel = true;
        core.PermissionRequested += (_, e) => e.State = CoreWebView2PermissionState.Deny;
    }

    private void OnNavigationCompleted(object? sender, CoreWebView2NavigationCompletedEventArgs e)
    {
        if (e.IsSuccess)
        {
            loadedOnce = true;
            retry.Stop();
            HideNotice();
            return;
        }
        if (e.WebErrorStatus == CoreWebView2WebErrorStatus.OperationCanceled) return;
        // Setelah pemuatan pertama, service worker Visitor menyajikan peta tanpa jaringan; pesan
        // ini hanya muncul bila halaman sama sekali belum pernah termuat.
        Log.Write($"Gagal memuat ({e.WebErrorStatus}); coba lagi tiap {RetryEvery.TotalSeconds:0} detik.");
        ShowNotice("Menyambungkan ke peta…\nConnecting to the map…");
        retry.Start();
    }

    private void Retry()
    {
        if (webView.CoreWebView2 is null) return;
        if (loadedOnce) webView.CoreWebView2.Reload();
        else webView.CoreWebView2.Navigate(config.Url.AbsoluteUri);
    }

    private void OnProcessFailed(object? sender, CoreWebView2ProcessFailedEventArgs e)
    {
        Log.Write($"Proses WebView2 gagal: {e.ProcessFailedKind} ({e.Reason})");
        switch (e.ProcessFailedKind)
        {
            case CoreWebView2ProcessFailedKind.BrowserProcessExited:
                // WebView2 tidak bisa dipakai lagi di proses ini; watchdog membuat ulang dari awal.
                Exit(ShellExitCode.BrowserFailed);
                break;
            case CoreWebView2ProcessFailedKind.RenderProcessExited:
            case CoreWebView2ProcessFailedKind.RenderProcessUnresponsive:
            case CoreWebView2ProcessFailedKind.FrameRenderProcessExited:
                webView.CoreWebView2?.Reload();
                break;
        }
    }

    private void OnPreviewKeyDown(object sender, KeyEventArgs e)
    {
        var exitChord = ModifierKeys.Control | ModifierKeys.Alt | ModifierKeys.Shift;
        if (e.Key == Key.Q && Keyboard.Modifiers == exitChord)
        {
            e.Handled = true;
            Log.Write("Teknisi keluar dengan Ctrl+Alt+Shift+Q.");
            Exit(ShellExitCode.Deliberate);
        }
    }

    private void OnSourceInitialized(object? sender, EventArgs e)
    {
        var window = new WindowInteropHelper(this).Handle;
        HwndSource.FromHwnd(window)?.AddHook(BlockSystemMenu);
        EdgeGesture.DisableFor(window);
    }

    private static nint BlockSystemMenu(nint window, int message, nint wParam, nint lParam, ref bool handled)
    {
        if (message == WmSysCommand && BlockedSystemCommands.Contains((int)wParam & 0xFFF0)) handled = true;
        return 0;
    }

    private void OnClosing(object? sender, CancelEventArgs e)
    {
        // Alt+F4 dan penutupan lain dari pengunjung diabaikan.
        if (!exiting) e.Cancel = true;
    }

    private void Exit(int code)
    {
        exiting = true;
        retry.Stop();
        Application.Current.Shutdown(code);
    }

    private void ShowNotice(string text)
    {
        notice.Text = text;
        notice.Visibility = Visibility.Visible;
        webView.Visibility = Visibility.Hidden;
        Focus();
    }

    private void HideNotice()
    {
        notice.Visibility = Visibility.Collapsed;
        webView.Visibility = Visibility.Visible;
        webView.Focus();
    }
}
