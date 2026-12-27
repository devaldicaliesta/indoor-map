using System.Text.Json;

namespace InfoPointShell.Core;

/// <summary>Konfigurasi perangkat: alamat Info Point yang dibuka shell.</summary>
public sealed record ShellConfig(Uri Url)
{
    private static readonly JsonSerializerOptions JsonOptions = new() { WriteIndented = true };

    /// <summary>
    /// Memeriksa alamat Info Point. Mengembalikan pesan galat untuk teknisi, atau null bila sah.
    /// </summary>
    public static string? ValidateUrl(string? text, out Uri? url)
    {
        url = null;
        if (string.IsNullOrWhiteSpace(text)) return "Alamat Info Point wajib diisi.";
        if (!Uri.TryCreate(text.Trim(), UriKind.Absolute, out var parsed))
            return "Alamat tidak sah. Contoh: https://peta.contoh.id/ip/LOBI?venue=…";
        if (parsed.Scheme != Uri.UriSchemeHttps && parsed.Scheme != Uri.UriSchemeHttp)
            return "Alamat harus diawali https:// atau http://.";
        if (!string.IsNullOrEmpty(parsed.UserInfo))
            return "Alamat tidak boleh memuat nama pengguna atau password.";
        // Info Point selalu di route /ip/:code; alamat lain berarti salah salin dari Admin.
        if (!HasInfoPointPath(parsed))
            return "Alamat harus menunjuk ke Info Point (…/ip/KODE). Salin dari Admin → Titik Asal → Info Point.";
        url = parsed;
        return null;
    }

    /// <summary>Membaca isi berkas konfigurasi. Galat dikembalikan sebagai pesan, bukan exception.</summary>
    public static ShellConfig? Parse(string json, out string? error)
    {
        error = null;
        string? text;
        try
        {
            using var doc = JsonDocument.Parse(json);
            text = doc.RootElement.ValueKind == JsonValueKind.Object
                && doc.RootElement.TryGetProperty("url", out var value)
                && value.ValueKind == JsonValueKind.String
                    ? value.GetString()
                    : null;
        }
        catch (JsonException)
        {
            error = "Berkas konfigurasi rusak (bukan JSON).";
            return null;
        }
        error = ValidateUrl(text, out var url);
        return url is null ? null : new ShellConfig(url);
    }

    public string ToJson() => JsonSerializer.Serialize(new { url = Url.AbsoluteUri }, JsonOptions);

    /// <summary>
    /// Navigasi hanya ke origin yang sama. Tautan luar (misalnya situs iklan) tidak dibuka di layar
    /// umum agar pengunjung tidak keluar dari Info Point.
    /// </summary>
    public bool Allows(Uri target) =>
        target.Scheme == Url.Scheme
        && string.Equals(target.Host, Url.Host, StringComparison.OrdinalIgnoreCase)
        && target.Port == Url.Port;

    public bool IsInfoPoint(Uri target) => Allows(target) && HasInfoPointPath(target);

    private static bool HasInfoPointPath(Uri url)
    {
        var segments = url.AbsolutePath.Split('/', StringSplitOptions.RemoveEmptyEntries);
        return segments.Length >= 2 && segments[^2] == "ip";
    }
}
