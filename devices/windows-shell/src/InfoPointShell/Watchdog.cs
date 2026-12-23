using System.ComponentModel;
using System.Diagnostics;
using InfoPointShell.Core;

namespace InfoPointShell;

/// <summary>
/// Menjalankan shell sebagai proses anak dan menyalakannya lagi bila keluar selain lewat pintasan
/// teknisi, termasuk bila jendelanya macet (tidak merespons) lebih dari satu menit.
/// </summary>
internal static class Watchdog
{
    private static readonly TimeSpan PollEvery = TimeSpan.FromSeconds(10);
    private const int HungPollsBeforeKill = 6;

    public static async Task RunAsync()
    {
        var policy = new RestartPolicy();
        Log.Write("Watchdog mulai.");
        while (true)
        {
            int exitCode;
            try
            {
                exitCode = await RunChildAsync();
            }
            catch (Win32Exception ex)
            {
                Log.Write($"Shell gagal dijalankan: {ex.Message}");
                exitCode = -1;
            }
            if (!ShellExitCode.ShouldRestart(exitCode))
            {
                Log.Write("Shell ditutup teknisi; watchdog berhenti.");
                return;
            }
            var delay = policy.RecordCrash(DateTimeOffset.Now);
            Log.Write($"Shell berhenti (kode {exitCode}); mulai lagi dalam {delay.TotalSeconds:0} detik.");
            await Task.Delay(delay);
        }
    }

    private static async Task<int> RunChildAsync()
    {
        using var child = Process.Start(new ProcessStartInfo(Paths.Executable) { UseShellExecute = false })
            ?? throw new Win32Exception("Process.Start mengembalikan null.");
        Log.Write($"Shell berjalan, PID {child.Id}.");
        var hungPolls = 0;
        while (!child.WaitForExit(PollEvery))
        {
            child.Refresh();
            // Responding hanya bermakna setelah jendela utama ada.
            hungPolls = child.MainWindowHandle != IntPtr.Zero && !child.Responding ? hungPolls + 1 : 0;
            if (hungPolls < HungPollsBeforeKill) continue;
            Log.Write("Jendela shell tidak merespons selama satu menit; proses dihentikan.");
            child.Kill(entireProcessTree: true);
        }
        await child.WaitForExitAsync();
        return child.ExitCode;
    }
}
