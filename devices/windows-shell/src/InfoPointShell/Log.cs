using System.IO;

namespace InfoPointShell;

/// <summary>Log teks sederhana untuk teknisi; dipotong saat lewat 1 MB agar disk tidak penuh.</summary>
internal static class Log
{
    private const long MaxBytes = 1024 * 1024;
    private static readonly Lock Gate = new();

    public static void Write(string message)
    {
        try
        {
            lock (Gate)
            {
                Directory.CreateDirectory(Paths.LocalData);
                var file = new FileInfo(Paths.LogFile);
                if (file.Exists && file.Length > MaxBytes)
                    File.Move(file.FullName, file.FullName + ".1", overwrite: true);
                File.AppendAllText(
                    Paths.LogFile,
                    $"{DateTimeOffset.Now:yyyy-MM-dd HH:mm:ss zzz} [{Environment.ProcessId}] {message}{Environment.NewLine}");
            }
        }
        catch (IOException)
        {
            // Log tidak boleh membuat shell crash.
        }
        catch (UnauthorizedAccessException)
        {
        }
    }
}
