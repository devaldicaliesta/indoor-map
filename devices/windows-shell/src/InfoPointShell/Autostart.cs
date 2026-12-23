using Microsoft.Win32;

namespace InfoPointShell;

/// <summary>
/// Auto-start lewat kunci Run milik pengguna, dipasangkan dengan masuk otomatis Windows.
/// Tanpa hak administrator, dan Run hanya berjalan setelah desktop siap sehingga layar bisa dipakai.
/// </summary>
internal static class Autostart
{
    private const string RunKey = @"Software\Microsoft\Windows\CurrentVersion\Run";
    private const string ValueName = "IndoorMapInfoPoint";

    public static void Install()
    {
        using var key = Registry.CurrentUser.CreateSubKey(RunKey);
        key.SetValue(ValueName, $"\"{Paths.Executable}\" --watchdog");
    }

    public static void Remove()
    {
        using var key = Registry.CurrentUser.OpenSubKey(RunKey, writable: true);
        key?.DeleteValue(ValueName, throwOnMissingValue: false);
    }
}
