using System.Buffers;
using System.Text;

namespace YetAnotherFileManager.Interop;

/// <summary>
///     A short-lived UTF-8 copy of a string for one synchronous native call: small strings use the
///     caller's stack span, larger ones rent from the chosen pool until disposed.
/// </summary>
internal ref struct Utf8Scratch
{
    /// <summary>The most UTF-8 bytes a call keeps on the stack.</summary>
    public const int StackLimit = 256;

    private Span<byte> _bytes;
    private byte[]? _rented;
    private readonly ArrayPool<byte> _pool;
    private readonly bool _sensitive;

    public Utf8Scratch(string? value, Span<byte> stackBuffer, bool sensitive = false,
        ArrayPool<byte>? pool = null)
    {
        _pool = pool ?? ArrayPool<byte>.Shared;
        _sensitive = sensitive;
        _rented = null;
        _bytes = default;

        if (string.IsNullOrEmpty(value))
            return;

        var length = Encoding.UTF8.GetByteCount(value.AsSpan());

        if (length <= stackBuffer.Length)
            _bytes = stackBuffer[..length];
        else
        {
            _rented = _pool.Rent(length);
            _bytes = _rented.AsSpan(0, length);
        }

        Encoding.UTF8.GetBytes(value.AsSpan(), _bytes);
    }

    public readonly int Length => _bytes.Length;

    public readonly Span<byte> Bytes => _bytes;

    /// <summary>The rented array while alive, exposed so tests can check it is cleared before return.</summary>
    internal readonly byte[]? Rented => _rented;

    public void Dispose()
    {
        if (_sensitive)
            _bytes.Clear();

        if (_rented is { } rented)
            _pool.Return(rented);

        _bytes = default;
        _rented = null;
    }
}
