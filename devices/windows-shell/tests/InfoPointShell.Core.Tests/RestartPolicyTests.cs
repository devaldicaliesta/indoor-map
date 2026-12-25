using InfoPointShell.Core;
using Xunit;

namespace InfoPointShell.Core.Tests;

public class RestartPolicyTests
{
    private static readonly DateTimeOffset Start = new(2026, 12, 23, 8, 0, 0, TimeSpan.Zero);

    [Fact]
    public void RestartsQuicklyAfterOccasionalCrashes()
    {
        var policy = new RestartPolicy();
        for (var i = 0; i < 3; i++)
            Assert.Equal(RestartPolicy.MinDelay, policy.RecordCrash(Start.AddSeconds(i * 10)));
    }

    [Fact]
    public void BacksOffOnRepeatedCrashesUpToTheMaximum()
    {
        var policy = new RestartPolicy();
        var delays = Enumerable.Range(0, 12)
            .Select(i => policy.RecordCrash(Start.AddSeconds(i)))
            .ToList();
        Assert.Equal(TimeSpan.FromSeconds(4), delays[3]);
        Assert.Equal(TimeSpan.FromSeconds(8), delays[4]);
        Assert.Equal(RestartPolicy.MaxDelay, delays[^1]);
        Assert.All(delays.Zip(delays.Skip(1)), pair => Assert.True(pair.Second >= pair.First));
    }

    [Fact]
    public void ForgetsCrashesOutsideTheWindow()
    {
        var policy = new RestartPolicy();
        for (var i = 0; i < 6; i++) policy.RecordCrash(Start.AddSeconds(i));
        var later = Start + RestartPolicy.Window + TimeSpan.FromMinutes(1);
        Assert.Equal(RestartPolicy.MinDelay, policy.RecordCrash(later));
    }
}
