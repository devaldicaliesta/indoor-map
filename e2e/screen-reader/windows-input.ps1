# Tombol sungguhan (SendInput) dan tangkapan layar desktop untuk uji NVDA; perintah dibaca dari stdin.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing, System.Windows.Forms
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
using System.Threading;

public static class RealInput {
  [StructLayout(LayoutKind.Sequential)]
  struct KeyboardInput { public ushort Vk; public ushort Scan; public uint Flags; public uint Time; public IntPtr Extra; }
  [StructLayout(LayoutKind.Explicit, Size = 40)]
  struct Input { [FieldOffset(0)] public uint Type; [FieldOffset(8)] public KeyboardInput Key; }

  [DllImport("user32.dll", SetLastError = true)] static extern uint SendInput(uint count, Input[] inputs, int size);
  [DllImport("user32.dll")] static extern uint MapVirtualKey(uint code, uint type);
  [DllImport("user32.dll")] static extern short VkKeyScan(char character);
  [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr window);
  [DllImport("user32.dll")] static extern bool ShowWindow(IntPtr window, int command);

  static void Send(ushort key, bool extended, bool up) {
    var input = new Input { Type = 1 };
    input.Key.Vk = key;
    input.Key.Scan = (ushort)MapVirtualKey(key, 0);
    input.Key.Flags = (extended ? 1u : 0u) | (up ? 2u : 0u);
    if (SendInput(1, new[] { input }, Marshal.SizeOf(typeof(Input))) != 1)
      throw new InvalidOperationException("SendInput " + Marshal.GetLastWin32Error());
  }

  public static void Tap(int key, bool extended) {
    Send((ushort)key, extended, false);
    Thread.Sleep(40);
    Send((ushort)key, extended, true);
  }

  public static void Shifted(int key) {
    Send(0x10, false, false);
    Tap(key, false);
    Send(0x10, false, true);
  }

  public static void Type(string text) {
    foreach (char c in text) {
      Tap(VkKeyScan(c) & 0xff, false);
      Thread.Sleep(140);
    }
  }

  public static void Front(IntPtr window) {
    ShowWindow(window, 3);
    Tap(0x12, false);
    SetForegroundWindow(window);
  }
}
'@
$keys = @{
  tab = @(0x09, $false); enter = @(0x0D, $false); escape = @(0x1B, $false); next = @(0x28, $true)
}
while ($null -ne ($line = [Console]::In.ReadLine())) {
  $verb, $value = $line -split ' ', 2
  try {
    switch ($verb) {
      'key' {
        if ($value -eq 'back') { [RealInput]::Shifted(0x09) }
        else { [RealInput]::Tap($keys[$value][0], $keys[$value][1]) }
      }
      'type' { [RealInput]::Type($value) }
      'front' {
        $window = Get-Process $value | Where-Object MainWindowHandle -ne 0 | Select-Object -First 1
        if (-not $window) { throw "jendela $value belum ada" }
        [RealInput]::Front($window.MainWindowHandle)
      }
      'shot' {
        $area = [Windows.Forms.SystemInformation]::VirtualScreen
        $image = New-Object Drawing.Bitmap $area.Width, $area.Height
        $canvas = [Drawing.Graphics]::FromImage($image)
        $canvas.CopyFromScreen($area.Location, [Drawing.Point]::Empty, $area.Size)
        $image.Save($value, [Drawing.Imaging.ImageFormat]::Png)
        $canvas.Dispose(); $image.Dispose()
      }
    }
    [Console]::Out.WriteLine('ok')
  } catch {
    [Console]::Out.WriteLine("gagal $($_.Exception.Message)")
  }
}
