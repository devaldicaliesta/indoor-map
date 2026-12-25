namespace InfoPointShell.Core;

/// <summary>
/// Jeda sebelum watchdog menyalakan ulang shell. Crash sesekali dipulihkan cepat; crash beruntun
/// (misalnya konfigurasi rusak atau runtime WebView2 hilang) diperlambat agar tidak membebani CPU.
/// </summary>
public sealed class RestartPolicy
{
    public static readonly TimeSpan Window = TimeSpan.FromMinutes(5);
    public static readonly TimeSpan MinDelay = TimeSpan.FromSeconds(2);
    public static readonly TimeSpan MaxDelay = TimeSpan.FromSeconds(60);
    private const int FastRestarts = 3;

    private readonly Queue<DateTimeOffset> crashes = new();

    /// <summary>Mencatat crash pada <paramref name="now"/> dan mengembalikan jeda sebelum mulai lagi.</summary>
    public TimeSpan RecordCrash(DateTimeOffset now)
    {
        while (crashes.Count > 0 && now - crashes.Peek() > Window) crashes.Dequeue();
        crashes.Enqueue(now);
        var extra = crashes.Count - FastRestarts;
        if (extra <= 0) return MinDelay;
        var seconds = MinDelay.TotalSeconds * Math.Pow(2, Math.Min(extra, 10));
        return TimeSpan.FromSeconds(Math.Min(seconds, MaxDelay.TotalSeconds));
    }
}
