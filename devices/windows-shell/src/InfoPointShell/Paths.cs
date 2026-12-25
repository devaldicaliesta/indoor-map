using System.IO;

namespace InfoPointShell;

internal static class Paths
{
    /// <summary>
    /// Konfigurasi di ProgramData agar berlaku untuk akun Windows mana pun yang masuk otomatis;
    /// teknisi mengisinya sekali dengan --configure.
    /// </summary>
    public static string ConfigFile =>
        Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.CommonApplicationData),
            "IndoorMap", "InfoPointShell", "config.json");

    /// <summary>
    /// Data WebView2 (token pairing di localStorage, cache service worker) per akun Windows. Bawaan
    /// WebView2 menaruhnya di samping exe, yang tidak bisa ditulis bila dipasang di Program Files.
    /// </summary>
    public static string LocalData =>
        Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "IndoorMap", "InfoPointShell");

    public static string WebViewData => Path.Combine(LocalData, "WebView2");

    public static string LogFile => Path.Combine(LocalData, "shell.log");

    public static string Executable =>
        Environment.ProcessPath ?? throw new InvalidOperationException("Path exe tidak diketahui.");
}
