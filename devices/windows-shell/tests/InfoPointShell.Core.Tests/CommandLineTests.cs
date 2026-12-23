using InfoPointShell.Core;
using Xunit;

namespace InfoPointShell.Core.Tests;

public class CommandLineTests
{
    [Theory]
    [InlineData(new string[0], ShellMode.Show)]
    [InlineData(new[] { "--watchdog" }, ShellMode.Watchdog)]
    [InlineData(new[] { "--CONFIGURE" }, ShellMode.Configure)]
    [InlineData(new[] { "--install-autostart" }, ShellMode.InstallAutostart)]
    [InlineData(new[] { "--remove-autostart" }, ShellMode.RemoveAutostart)]
    [InlineData(new[] { "--lain" }, ShellMode.Help)]
    public void ParsesModes(string[] args, ShellMode expected) =>
        Assert.Equal(expected, CommandLine.Parse(args));

    [Theory]
    [InlineData(ShellExitCode.Deliberate, false)]
    [InlineData(ShellExitCode.BrowserFailed, true)]
    [InlineData(-532462766, true)]
    public void RestartsOnEveryExitExceptDeliberate(int code, bool restart) =>
        Assert.Equal(restart, ShellExitCode.ShouldRestart(code));
}
