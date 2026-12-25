using System.Windows;
using InfoPointShell.Core;

namespace InfoPointShell;

public partial class App : Application
{
    // Dipegang sampai proses selesai; mutex yang dilepas GC membuat instance kedua bisa jalan.
    private Mutex? instance;

    protected override void OnStartup(StartupEventArgs e)
    {
        base.OnStartup(e);
        // Galat tak tertangani tetap membuat proses keluar (watchdog menyalakannya lagi), tetapi
        // penyebabnya tercatat untuk teknisi.
        AppDomain.CurrentDomain.UnhandledException += (_, args) => Log.Write($"Galat tak tertangani: {args.ExceptionObject}");
        DispatcherUnhandledException += (_, args) => Log.Write($"Galat tak tertangani: {args.Exception}");
        var mode = CommandLine.Parse(e.Args);
        switch (mode)
        {
            case ShellMode.Watchdog:
                if (!TakeInstance("Watchdog")) { Shutdown(0); return; }
                Task.Run(Watchdog.RunAsync).ContinueWith(_ => Dispatcher.Invoke(() => Shutdown(0)));
                return;
            case ShellMode.Configure:
                new ConfigWindow(ReadConfig(out _), onSaved: _ => Shutdown(0), onCancel: () => Shutdown(0)).Show();
                return;
            case ShellMode.InstallAutostart:
                Autostart.Install();
                Done("Auto-start terpasang. Watchdog Info Point berjalan saat pengguna Windows ini masuk.");
                return;
            case ShellMode.RemoveAutostart:
                Autostart.Remove();
                Done("Auto-start dihapus.");
                return;
            case ShellMode.Help:
                Done(CommandLine.Usage);
                return;
            default:
                if (!TakeInstance("Show")) { Shutdown(0); return; }
                StartShow();
                return;
        }
    }

    private void StartShow()
    {
        var config = ReadConfig(out var error);
        if (config is not null)
        {
            new MainWindow(config).Show();
            return;
        }
        Log.Write($"Konfigurasi belum siap: {error}");
        new ConfigWindow(null, onSaved: saved => new MainWindow(saved).Show(), onCancel: () => Shutdown(ShellExitCode.Deliberate)).Show();
    }

    private static ShellConfig? ReadConfig(out string? error)
    {
        try
        {
            return ShellConfig.Parse(System.IO.File.ReadAllText(Paths.ConfigFile), out error);
        }
        catch (Exception ex) when (ex is System.IO.IOException or UnauthorizedAccessException)
        {
            error = $"Berkas konfigurasi tidak terbaca: {Paths.ConfigFile}";
            return null;
        }
    }

    private bool TakeInstance(string role)
    {
        instance = new Mutex(initiallyOwned: true, $@"Local\IndoorMap.InfoPointShell.{role}", out var created);
        return created;
    }

    private void Done(string message)
    {
        MessageBox.Show(message, "Info Point Shell");
        Shutdown(0);
    }
}
