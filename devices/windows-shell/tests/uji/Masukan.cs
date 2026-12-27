using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;

namespace Uji
{
    public static class Masukan
    {
        [StructLayout(LayoutKind.Sequential)]
        private struct MouseInput { public int Dx, Dy; public uint Data, Flags, Time; public IntPtr Extra; }

        [StructLayout(LayoutKind.Sequential)]
        private struct KeyInput { public ushort Vk, Scan; public uint Flags, Time; public IntPtr Extra; }

        [StructLayout(LayoutKind.Explicit)]
        private struct InputData { [FieldOffset(0)] public MouseInput Mouse; [FieldOffset(0)] public KeyInput Key; }

        [StructLayout(LayoutKind.Sequential)]
        private struct Input { public uint Type; public InputData Data; }

        [StructLayout(LayoutKind.Sequential)]
        public struct Titik { public int X, Y; public Titik(int x, int y) { X = x; Y = y; } }

        [StructLayout(LayoutKind.Sequential)]
        private struct Kotak { public int Left, Top, Right, Bottom; }

        [StructLayout(LayoutKind.Sequential)]
        private struct PointerInfo
        {
            public int Type;
            public uint Id, Frame, Flags;
            public IntPtr Device, Target;
            public Titik Pixel, Himetric, PixelRaw, HimetricRaw;
            public uint Time, History;
            public int Data;
            public uint KeyStates;
            public ulong Performance;
            public int ButtonChange;
        }

        [StructLayout(LayoutKind.Sequential)]
        private struct TouchInfo
        {
            public PointerInfo Pointer;
            public uint TouchFlags, TouchMask;
            public Kotak Contact, ContactRaw;
            public uint Orientation, Pressure;
        }

        [DllImport("user32.dll", SetLastError = true)]
        private static extern uint SendInput(uint count, Input[] inputs, int size);
        [DllImport("user32.dll")]
        private static extern uint MapVirtualKey(uint code, uint type);
        [DllImport("user32.dll", SetLastError = true)]
        private static extern bool SetCursorPos(int x, int y);
        [DllImport("user32.dll", SetLastError = true)]
        private static extern bool InitializeTouchInjection(uint count, uint mode);
        [DllImport("user32.dll", SetLastError = true)]
        private static extern bool InjectTouchInput(uint count, [In] TouchInfo[] contacts);

        private static readonly HashSet<ushort> Extended = new HashSet<ushort>
            { 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x2D, 0x2E, 0x5B, 0x5C, 0x5D, 0xA6, 0xA7, 0xAC, 0xB4 };

        private static void Kirim(params Input[] inputs)
        {
            if (SendInput((uint)inputs.Length, inputs, Marshal.SizeOf<Input>()) != inputs.Length)
                throw new Win32Exception(Marshal.GetLastWin32Error());
        }

        private static Input Kunci(ushort vk, bool up)
        {
            var flags = (Extended.Contains(vk) ? 1u : 0u) | (up ? 2u : 0u);
            return new Input { Type = 1, Data = new InputData { Key = new KeyInput { Vk = vk, Scan = (ushort)MapVirtualKey(vk, 0), Flags = flags } } };
        }

        public static void Tombol(params ushort[] keys)
        {
            foreach (var key in keys) { Kirim(Kunci(key, false)); Thread.Sleep(30); }
            for (var i = keys.Length - 1; i >= 0; i--) { Kirim(Kunci(keys[i], true)); Thread.Sleep(30); }
        }

        public static void Ketik(string text)
        {
            foreach (var letter in text)
            {
                Kirim(
                    new Input { Type = 1, Data = new InputData { Key = new KeyInput { Scan = letter, Flags = 4 } } },
                    new Input { Type = 1, Data = new InputData { Key = new KeyInput { Scan = letter, Flags = 6 } } });
                Thread.Sleep(5);
            }
        }

        private static void Tetikus(uint flags, uint data)
        {
            Kirim(new Input { Data = new InputData { Mouse = new MouseInput { Flags = flags, Data = data } } });
        }

        public static void Klik(int x, int y, string button)
        {
            SetCursorPos(x, y);
            Thread.Sleep(60);
            uint down = button == "kanan" ? 0x8u : button == "tengah" ? 0x20u : button.StartsWith("samping") ? 0x80u : 0x2u;
            uint data = button == "samping1" ? 1u : button == "samping2" ? 2u : 0u;
            Tetikus(down, data);
            Thread.Sleep(60);
            Tetikus(down * 2, data);
        }

        public static void Roda(int x, int y, int steps, bool ctrl)
        {
            SetCursorPos(x, y);
            Thread.Sleep(60);
            if (ctrl) Kirim(Kunci(0x11, false));
            for (var i = 0; i < Math.Abs(steps); i++)
            {
                Tetikus(0x800, unchecked((uint)(120 * Math.Sign(steps))));
                Thread.Sleep(40);
            }
            if (ctrl) Kirim(Kunci(0x11, true));
        }

        public static void SiapkanSentuhan()
        {
            if (!InitializeTouchInjection(10, 3)) throw new Win32Exception(Marshal.GetLastWin32Error());
        }

        private static void Suntik(Titik[] points, uint flags)
        {
            var contacts = new TouchInfo[points.Length];
            for (var i = 0; i < points.Length; i++)
            {
                var p = points[i];
                contacts[i].Pointer.Type = 2;
                contacts[i].Pointer.Id = (uint)i;
                contacts[i].Pointer.Flags = flags;
                contacts[i].Pointer.Pixel = p;
                contacts[i].TouchMask = 7;
                contacts[i].Contact = new Kotak { Left = p.X - 4, Top = p.Y - 4, Right = p.X + 4, Bottom = p.Y + 4 };
                contacts[i].Orientation = 90;
                contacts[i].Pressure = 32000;
            }
            if (!InjectTouchInput((uint)points.Length, contacts)) throw new Win32Exception(Marshal.GetLastWin32Error());
        }

        public static void Gestur(Titik[] from, Titik[] to, int moveMs, int holdMs)
        {
            const int step = 16;
            Suntik(from, 0x10006);
            for (var held = 0; held < holdMs; held += step) { Thread.Sleep(step); Suntik(from, 0x20006); }
            var steps = Math.Max(1, moveMs / step);
            for (var s = 1; s <= steps && moveMs > 0; s++)
            {
                var now = new Titik[from.Length];
                for (var i = 0; i < from.Length; i++)
                    now[i] = new Titik(from[i].X + (to[i].X - from[i].X) * s / steps, from[i].Y + (to[i].Y - from[i].Y) * s / steps);
                Thread.Sleep(step);
                Suntik(now, 0x20006);
            }
            Thread.Sleep(step);
            Suntik(moveMs > 0 ? to : from, 0x40000);
        }

        public static void Ketuk(int x, int y)
        {
            var point = new[] { new Titik(x, y) };
            Gestur(point, point, 0, 60);
        }
    }

    public static class Layar
    {
        [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
        private struct DevMode
        {
            [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 32)] public string DeviceName;
            public ushort SpecVersion, DriverVersion, Size, DriverExtra;
            public uint Fields;
            public int PositionX, PositionY;
            public uint Orientation, FixedOutput;
            public short Color, Duplex, YResolution, TtOption, Collate;
            [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 32)] public string FormName;
            public ushort LogPixels;
            public uint BitsPerPel, Width, Height, DisplayFlags, Frequency;
            public uint IcmMethod, IcmIntent, MediaType, DitherType, Reserved1, Reserved2, PanningWidth, PanningHeight;
        }

        private delegate bool WindowCallback(IntPtr window, IntPtr state);

        [StructLayout(LayoutKind.Sequential)]
        private struct Kotak { public int Left, Top, Right, Bottom; }

        [DllImport("user32.dll", CharSet = CharSet.Unicode, EntryPoint = "EnumDisplaySettingsW")]
        private static extern bool EnumDisplaySettings(string device, int mode, ref DevMode settings);
        [DllImport("user32.dll", CharSet = CharSet.Unicode, EntryPoint = "ChangeDisplaySettingsW")]
        private static extern int ChangeDisplaySettings(ref DevMode settings, uint flags);
        [DllImport("user32.dll")]
        private static extern bool EnumWindows(WindowCallback callback, IntPtr state);
        [DllImport("user32.dll")]
        private static extern bool IsWindowVisible(IntPtr window);
        [DllImport("user32.dll", CharSet = CharSet.Unicode)]
        private static extern int GetClassName(IntPtr window, StringBuilder name, int size);
        [DllImport("user32.dll")]
        private static extern uint GetWindowThreadProcessId(IntPtr window, out uint process);
        [DllImport("user32.dll")]
        private static extern bool GetWindowRect(IntPtr window, out Kotak rect);
        [DllImport("user32.dll")]
        private static extern IntPtr GetForegroundWindow();
        [DllImport("dwmapi.dll")]
        private static extern int DwmGetWindowAttribute(IntPtr window, int attribute, out int value, int size);
        [DllImport("ntdll.dll")]
        private static extern int NtSuspendProcess(IntPtr process);

        private static string NamaProses(IntPtr window)
        {
            GetWindowThreadProcessId(window, out var id);
            try { return Process.GetProcessById((int)id).ProcessName; } catch (ArgumentException) { return "?"; }
        }

        public static string Atur(int width, int height)
        {
            var mode = new DevMode { Size = (ushort)Marshal.SizeOf<DevMode>() };
            EnumDisplaySettings(null, -1, ref mode);
            mode.Width = (uint)width;
            mode.Height = (uint)height;
            mode.Fields = 0x180000;
            return "kode " + ChangeDisplaySettings(ref mode, 0);
        }

        public static string[] JendelaTampak()
        {
            var found = new List<string>();
            EnumWindows((window, _) =>
            {
                if (!IsWindowVisible(window)) return true;
                if (DwmGetWindowAttribute(window, 14, out var cloaked, 4) == 0 && cloaked != 0) return true;
                GetWindowRect(window, out var r);
                if (r.Right - r.Left < 2 || r.Bottom - r.Top < 2) return true;
                var name = new StringBuilder(128);
                GetClassName(window, name, name.Capacity);
                found.Add(NamaProses(window) + ":" + System.Text.RegularExpressions.Regex.Replace(name.ToString(), "[0-9a-f-]{20,}", "*")
                    + " " + (r.Right - r.Left) + "x" + (r.Bottom - r.Top));
                return true;
            }, IntPtr.Zero);
            return found.ToArray();
        }

        public static string JendelaDepan() { return NamaProses(GetForegroundWindow()); }

        public static void Bekukan(Process process) { NtSuspendProcess(process.Handle); }
    }
}

namespace Uji
{
    using System.Net.WebSockets;
    using System.Text.Json;
    using System.Text.Json.Nodes;

    public static class DevTools
    {
        public static string Panggil(string address, string method, string parameters, int timeoutMs)
        {
            using var limit = new CancellationTokenSource(timeoutMs);
            using var socket = new ClientWebSocket();
            socket.ConnectAsync(new Uri(address), limit.Token).GetAwaiter().GetResult();
            var request = new JsonObject { ["id"] = 1, ["method"] = method, ["params"] = JsonNode.Parse(parameters) };
            var bytes = Encoding.UTF8.GetBytes(request.ToJsonString());
            socket.SendAsync(new ArraySegment<byte>(bytes), WebSocketMessageType.Text, true, limit.Token).GetAwaiter().GetResult();
            var buffer = new byte[65536];
            while (true)
            {
                using var message = new System.IO.MemoryStream();
                WebSocketReceiveResult part;
                do
                {
                    part = socket.ReceiveAsync(new ArraySegment<byte>(buffer), limit.Token).GetAwaiter().GetResult();
                    message.Write(buffer, 0, part.Count);
                } while (!part.EndOfMessage);
                var reply = JsonNode.Parse(Encoding.UTF8.GetString(message.ToArray()));
                if ((int?)reply?["id"] == 1) return reply.ToJsonString();
            }
        }
    }
}
