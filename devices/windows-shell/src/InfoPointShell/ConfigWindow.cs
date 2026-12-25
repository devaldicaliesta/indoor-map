using System.IO;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;
using InfoPointShell.Core;

namespace InfoPointShell;

/// <summary>Jendela teknisi untuk mengisi alamat Info Point (disalin dari Admin).</summary>
internal sealed class ConfigWindow : Window
{
    private readonly TextBox urlBox = new() { FontSize = 16, Padding = new Thickness(6), MinWidth = 520 };
    private readonly TextBlock errorText = new() { Foreground = Brushes.DarkRed, TextWrapping = TextWrapping.Wrap, Margin = new Thickness(0, 8, 0, 0) };
    private readonly Action<ShellConfig> onSaved;
    private readonly Action onCancel;
    private bool saved;

    public ConfigWindow(ShellConfig? current, Action<ShellConfig> onSaved, Action onCancel)
    {
        this.onSaved = onSaved;
        this.onCancel = onCancel;
        Title = "Info Point Shell · Alamat Info Point";
        SizeToContent = SizeToContent.WidthAndHeight;
        ResizeMode = ResizeMode.NoResize;
        WindowStartupLocation = WindowStartupLocation.CenterScreen;
        Topmost = true;
        urlBox.Text = current?.Url.AbsoluteUri ?? "";
        AutomationLabel(urlBox, "Alamat Info Point");

        var save = new Button { Content = "Simpan", IsDefault = true, Padding = new Thickness(16, 6, 16, 6), Margin = new Thickness(0, 0, 8, 0) };
        var cancel = new Button { Content = "Batal", IsCancel = true, Padding = new Thickness(16, 6, 16, 6) };
        save.Click += (_, _) => Save();

        var buttons = new StackPanel { Orientation = Orientation.Horizontal, HorizontalAlignment = HorizontalAlignment.Right, Margin = new Thickness(0, 16, 0, 0) };
        buttons.Children.Add(save);
        buttons.Children.Add(cancel);

        var panel = new StackPanel { Margin = new Thickness(24) };
        panel.Children.Add(new TextBlock { Text = "Alamat Info Point", FontWeight = FontWeights.SemiBold, Margin = new Thickness(0, 0, 0, 6) });
        panel.Children.Add(new TextBlock { Text = "Salin dari Admin → Titik Asal → Info Point → Aksi lain → Salin URL Info Point.", Foreground = Brushes.DimGray, Margin = new Thickness(0, 0, 0, 8) });
        panel.Children.Add(urlBox);
        panel.Children.Add(errorText);
        panel.Children.Add(new TextBlock { Text = $"Disimpan di {Paths.ConfigFile}", Foreground = Brushes.DimGray, FontSize = 11, Margin = new Thickness(0, 12, 0, 0) });
        panel.Children.Add(buttons);
        Content = panel;

        Loaded += (_, _) => urlBox.Focus();
        Closed += (_, _) => { if (!saved) this.onCancel(); };
    }

    private static void AutomationLabel(UIElement element, string name) =>
        System.Windows.Automation.AutomationProperties.SetName(element, name);

    private void Save()
    {
        var error = ShellConfig.ValidateUrl(urlBox.Text, out var url);
        if (url is null)
        {
            errorText.Text = error;
            return;
        }
        var config = new ShellConfig(url);
        try
        {
            Directory.CreateDirectory(Path.GetDirectoryName(Paths.ConfigFile)!);
            File.WriteAllText(Paths.ConfigFile, config.ToJson());
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            errorText.Text = $"Tidak bisa menyimpan: {ex.Message} Jalankan sebagai administrator.";
            return;
        }
        Log.Write($"Alamat Info Point disimpan: {config.Url.AbsoluteUri}");
        saved = true;
        Close();
        onSaved(config);
    }
}
