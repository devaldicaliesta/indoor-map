namespace InfoPointShell.Core;

public enum ShellMode
{
    /// <summary>Tampilkan Info Point (dijalankan oleh watchdog).</summary>
    Show,
    /// <summary>Menjaga proses shell tetap hidup; ini yang didaftarkan ke auto-start.</summary>
    Watchdog,
    Configure,
    InstallAutostart,
    RemoveAutostart,
    Help,
}

public static class CommandLine
{
    public static ShellMode Parse(IReadOnlyList<string> args) =>
        args.Count == 0
            ? ShellMode.Show
            : args[0].ToLowerInvariant() switch
            {
                "--watchdog" => ShellMode.Watchdog,
                "--configure" => ShellMode.Configure,
                "--install-autostart" => ShellMode.InstallAutostart,
                "--remove-autostart" => ShellMode.RemoveAutostart,
                _ => ShellMode.Help,
            };

    public const string Usage =
        "InfoPointShell [--watchdog | --configure | --install-autostart | --remove-autostart]\n"
        + "  tanpa argumen        tampilkan Info Point\n"
        + "  --watchdog           jalankan shell dan nyalakan ulang bila crash\n"
        + "  --configure          ubah alamat Info Point\n"
        + "  --install-autostart  jalankan watchdog saat pengguna Windows ini masuk\n"
        + "  --remove-autostart   hapus auto-start";
}
