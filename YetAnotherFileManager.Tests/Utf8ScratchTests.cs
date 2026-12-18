using System.Buffers;
using System.Text;
using Xunit;
using YetAnotherFileManager.Interop;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The stack/pool boundary of the UTF-8 scratch buffer used by synchronous native calls.
/// </summary>
public sealed class Utf8ScratchTests
{
    [Fact]
    public void Null_and_empty_encode_to_nothing()
    {
        Span<byte> stack = stackalloc byte[Utf8Scratch.StackLimit];

        using var empty = new Utf8Scratch("", stack);
        Assert.Equal(0, empty.Length);
        Assert.True(empty.Bytes.IsEmpty);

        using var nothing = new Utf8Scratch(null, stack);
        Assert.Equal(0, nothing.Length);
        Assert.True(nothing.Bytes.IsEmpty);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(1)]
    [InlineData(255)]
    [InlineData(256)]
    public void Values_up_to_the_limit_are_encoded_in_the_stack_buffer(int length)
    {
        var value = new string('a', length);
        Span<byte> stack = stackalloc byte[Utf8Scratch.StackLimit];
        stack.Fill(0xA5);

        using var scratch = new Utf8Scratch(value, stack);

        Assert.Equal(length, scratch.Length);
        Assert.Equal(Encoding.UTF8.GetBytes(value), scratch.Bytes.ToArray());
        Assert.All(stack[length..].ToArray(), item => Assert.Equal(0xA5, item));
    }

    [Theory]
    [InlineData(257)]
    [InlineData(1000)]
    public void Larger_values_rent_from_the_pool_and_leave_the_stack_buffer_alone(int length)
    {
        var value = new string('a', length);
        Span<byte> stack = stackalloc byte[Utf8Scratch.StackLimit];
        stack.Fill(0xA5);

        using var scratch = new Utf8Scratch(value, stack);

        Assert.Equal(length, scratch.Length);
        Assert.Equal(Encoding.UTF8.GetBytes(value), scratch.Bytes.ToArray());
        Assert.All(stack.ToArray(), item => Assert.Equal(0xA5, item));
    }

    [Fact]
    public void A_small_stack_buffer_still_encodes_through_the_pool()
    {
        var value = new string('x', 32);
        Span<byte> tiny = stackalloc byte[8];
        tiny.Fill(0xA5);

        using var scratch = new Utf8Scratch(value, tiny);

        Assert.Equal(32, scratch.Length);
        Assert.Equal(Encoding.UTF8.GetBytes(value), scratch.Bytes.ToArray());
        Assert.All(tiny.ToArray(), item => Assert.Equal(0xA5, item));
    }

    [Fact]
    public void Multi_byte_text_is_measured_in_utf8_bytes()
    {
        var value = new string('é', Utf8Scratch.StackLimit / 2 + 1);
        Span<byte> stack = stackalloc byte[Utf8Scratch.StackLimit];
        stack.Fill(0xA5);

        using var scratch = new Utf8Scratch(value, stack);

        Assert.Equal(Utf8Scratch.StackLimit + 2, scratch.Length);
        Assert.Equal(Encoding.UTF8.GetBytes(value), scratch.Bytes.ToArray());
        Assert.All(stack.ToArray(), item => Assert.Equal(0xA5, item));
    }

    [Fact]
    public void Sensitive_values_are_cleared_on_dispose()
    {
        const string password = "secret-password";
        Span<byte> stack = stackalloc byte[Utf8Scratch.StackLimit];
        var scratch = new Utf8Scratch(password, stack, sensitive: true);
        var length = scratch.Length;

        Assert.Equal(Encoding.UTF8.GetByteCount(password), length);
        Assert.Equal(Encoding.UTF8.GetBytes(password), scratch.Bytes.ToArray());

        scratch.Dispose();

        Assert.All(stack[..length].ToArray(), item => Assert.Equal(0, item));
        Assert.Equal(0, scratch.Length);
    }

    [Fact]
    public void Sensitive_rented_values_are_cleared_before_return()
    {
        var password = new string('s', Utf8Scratch.StackLimit + 100);
        var length = Encoding.UTF8.GetByteCount(password);
        var pool = new TrackingPool();
        Span<byte> stack = stackalloc byte[Utf8Scratch.StackLimit];
        var scratch = new Utf8Scratch(password, stack, sensitive: true, pool: pool);
        var rented = scratch.Rented;

        Assert.NotNull(rented);
        Assert.Equal(length, scratch.Length);
        Assert.All(scratch.Bytes.ToArray(), item => Assert.Equal((byte)'s', item));

        scratch.Dispose();

        Assert.Same(rented, pool.Returned);
        Assert.Equal(1, pool.Returns);
        Assert.All(pool.Returned![..length].ToArray(), item => Assert.Equal(0, item));
        Assert.Null(scratch.Rented);
        Assert.Equal(0, scratch.Length);
    }

    [Fact]
    public void Disposing_the_same_scratch_twice_is_safe()
    {
        var value = new string('p', Utf8Scratch.StackLimit + 64);
        var pool = new TrackingPool();
        Span<byte> stack = stackalloc byte[Utf8Scratch.StackLimit];
        var scratch = new Utf8Scratch(value, stack, sensitive: true, pool: pool);

        Assert.True(scratch.Length > Utf8Scratch.StackLimit);
        scratch.Dispose();
        scratch.Dispose();

        Assert.Equal(1, pool.Returns);
        Assert.Equal(0, scratch.Length);
        Assert.Null(scratch.Rented);
        Assert.True(scratch.Bytes.IsEmpty);
    }

    /// <summary>A pool of its own so a test can inspect the exact returned array without racing.</summary>
    private sealed class TrackingPool : ArrayPool<byte>
    {
        public byte[]? Rented { get; private set; }

        public byte[]? Returned { get; private set; }

        public int Returns { get; private set; }

        public override byte[] Rent(int minimumLength)
        {
            var array = new byte[Math.Max(minimumLength, 1)];
            Rented = array;
            return array;
        }

        public override void Return(byte[] array, bool clearArray = false)
        {
            Returned = array;
            Returns++;
        }
    }
}
