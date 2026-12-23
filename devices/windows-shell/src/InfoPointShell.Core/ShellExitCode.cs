namespace InfoPointShell.Core;

/// <summary>Kode keluar shell. Watchdog hanya berhenti pada <see cref="Deliberate"/>.</summary>
public static class ShellExitCode
{
    /// <summary>Teknisi keluar dengan pintasan keluar; watchdog ikut berhenti.</summary>
    public const int Deliberate = 0;

    /// <summary>Proses browser WebView2 mati; shell keluar agar watchdog membuat ulang semuanya.</summary>
    public const int BrowserFailed = 2;

    public static bool ShouldRestart(int exitCode) => exitCode != Deliberate;
}
