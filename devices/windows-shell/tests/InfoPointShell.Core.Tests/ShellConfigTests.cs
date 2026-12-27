using InfoPointShell.Core;
using Xunit;

namespace InfoPointShell.Core.Tests;

public class ShellConfigTests
{
    [Theory]
    [InlineData("https://peta.contoh.id/ip/LOBI?venue=7f1c")]
    [InlineData("http://192.168.1.20/ip/A1")]
    [InlineData("  https://peta.contoh.id/ip/LOBI  ")]
    [InlineData("https://contoh.id/peta/ip/LOBI")]
    public void AcceptsInfoPointUrls(string text)
    {
        Assert.Null(ShellConfig.ValidateUrl(text, out var url));
        Assert.NotNull(url);
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("peta.contoh.id/ip/LOBI")]
    [InlineData("file:///C:/ip/LOBI")]
    [InlineData("javascript:alert(1)")]
    [InlineData("https://peta.contoh.id/v/7f1c")]
    [InlineData("https://peta.contoh.id/ip/")]
    [InlineData("https://admin:rahasia@peta.contoh.id/ip/LOBI")]
    public void RejectsOtherUrls(string? text)
    {
        Assert.NotNull(ShellConfig.ValidateUrl(text, out var url));
        Assert.Null(url);
    }

    [Fact]
    public void RoundTripsThroughJson()
    {
        var config = new ShellConfig(new Uri("https://peta.contoh.id/ip/LOBI?venue=7f1c"));
        var parsed = ShellConfig.Parse(config.ToJson(), out var error);
        Assert.Null(error);
        Assert.Equal(config, parsed);
    }

    [Theory]
    [InlineData("bukan json")]
    [InlineData("[]")]
    [InlineData("{}")]
    [InlineData("{\"url\": 5}")]
    [InlineData("{\"url\": \"https://peta.contoh.id/admin\"}")]
    public void ReportsBrokenFiles(string json)
    {
        Assert.Null(ShellConfig.Parse(json, out var error));
        Assert.False(string.IsNullOrEmpty(error));
    }

    [Theory]
    [InlineData("https://peta.contoh.id/ip/LAIN?venue=9", true)]
    [InlineData("https://PETA.contoh.id/v/7f1c", true)]
    [InlineData("http://peta.contoh.id/ip/LOBI", false)]
    [InlineData("https://peta.contoh.id:8443/ip/LOBI", false)]
    [InlineData("https://situs-iklan.example/promo", false)]
    [InlineData("https://peta.contoh.id.example/ip/LOBI", false)]
    public void AllowsOnlySameOrigin(string target, bool allowed)
    {
        var config = new ShellConfig(new Uri("https://peta.contoh.id/ip/LOBI?venue=7f1c"));
        Assert.Equal(allowed, config.Allows(new Uri(target)));
    }

    [Theory]
    [InlineData("https://peta.contoh.id/ip/LAIN?venue=9", true)]
    [InlineData("https://peta.contoh.id/third-party-notices.txt", false)]
    [InlineData("https://peta.contoh.id/v/7f1c", false)]
    [InlineData("https://situs-iklan.example/ip/LOBI", false)]
    public void OpensOnlyInfoPointsFromNewWindows(string target, bool allowed)
    {
        var config = new ShellConfig(new Uri("https://peta.contoh.id/ip/LOBI?venue=7f1c"));
        Assert.Equal(allowed, config.IsInfoPoint(new Uri(target)));
    }
}
