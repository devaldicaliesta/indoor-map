using System.Runtime.InteropServices;

namespace InfoPointShell;

/// <summary>Menjaga layar Info Point tetap menyala selama shell berjalan.</summary>
internal static class Power
{
    private const uint EsContinuous = 0x80000000;
    private const uint EsSystemRequired = 0x00000001;
    private const uint EsDisplayRequired = 0x00000002;

    [DllImport("kernel32.dll")]
    private static extern uint SetThreadExecutionState(uint flags);

    public static void KeepDisplayOn() =>
        SetThreadExecutionState(EsContinuous | EsSystemRequired | EsDisplayRequired);
}
