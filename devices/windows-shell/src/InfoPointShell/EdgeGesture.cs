using System.Runtime.InteropServices;

namespace InfoPointShell;

internal static class EdgeGesture
{
    private const ushort VariantBool = 11;
    private static readonly Guid PropertyStoreId = new("886D8EEB-8CF2-4446-8D02-CDBA1DBDCF99");
    private static readonly PropertyKey DisableTouchWhenFullscreen =
        new() { FormatId = new Guid("32CE38B2-2C9A-41B1-9BC5-B3784394AA44"), PropertyId = 2 };

    [StructLayout(LayoutKind.Sequential)]
    private struct PropertyKey
    {
        public Guid FormatId;
        public uint PropertyId;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct PropertyVariant
    {
        public ushort Type;
        public ushort Reserved1;
        public ushort Reserved2;
        public ushort Reserved3;
        public nint Value;
        public nint Extra;
    }

    [ComImport]
    [Guid("886D8EEB-8CF2-4446-8D02-CDBA1DBDCF99")]
    [InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    private interface IPropertyStore
    {
        void GetCount(out uint count);
        void GetAt(uint index, out PropertyKey key);
        void GetValue(ref PropertyKey key, out PropertyVariant value);
        void SetValue(ref PropertyKey key, ref PropertyVariant value);
        void Commit();
    }

    [DllImport("shell32.dll", PreserveSig = false)]
    private static extern void SHGetPropertyStoreForWindow(
        nint window, ref Guid interfaceId, [MarshalAs(UnmanagedType.Interface)] out IPropertyStore store);

    public static void DisableFor(nint window)
    {
        try
        {
            var id = PropertyStoreId;
            SHGetPropertyStoreForWindow(window, ref id, out var store);
            var key = DisableTouchWhenFullscreen;
            var enabled = new PropertyVariant { Type = VariantBool, Value = 0xFFFF };
            store.SetValue(ref key, ref enabled);
            store.Commit();
            Marshal.ReleaseComObject(store);
        }
        catch (COMException ex)
        {
            Log.Write($"Geser dari tepi layar tidak bisa dimatikan: {ex.Message}");
        }
    }
}
