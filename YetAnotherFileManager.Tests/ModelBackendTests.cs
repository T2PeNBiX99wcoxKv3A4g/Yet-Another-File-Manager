using System.Buffers.Binary;
using System.Text;
using System.Text.Json;
using Photino.NET;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The 3D model backend as the app calls it: probe and preview through the Rust helper, plus the
///     data plane routes that serve model bytes, sidecar resources and metadata to the web view. The
///     fixtures live beside the native crate that produces them, so both suites verify the same files.
/// </summary>
public sealed class ModelBackendTests : IDisposable
{
    private static readonly byte[] PngSignature = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A];

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-model-tests", Guid.NewGuid().ToString("N"));

    public ModelBackendTests() => Directory.CreateDirectory(_root);

    public void Dispose() => Directory.Delete(_root, true);

    /// <summary>The shared fixtures, located by walking up from the test binaries to the repository.</summary>
    private static string Fixture(string name)
    {
        for (var directory = new DirectoryInfo(AppContext.BaseDirectory); directory is not null;
             directory = directory.Parent)
        {
            var candidate = Path.Combine(directory.FullName, "YetAnotherFileManager", "Native", "yafm-model",
                "tests", "fixtures", name);

            if (File.Exists(candidate))
                return candidate;
        }

        throw new FileNotFoundException($"The model fixture {name} was not found above {AppContext.BaseDirectory}.");
    }

    private static string Query(string path, string? resource = null, string? format = null) =>
        $"?path={Uri.EscapeDataString(path)}" +
        (resource is null ? "" : $"&resource={Uri.EscapeDataString(resource)}") +
        (format is null ? "" : $"&format={Uri.EscapeDataString(format)}");

    private static string Header(PhotinoResourceResponse response, string name)
    {
        foreach (var line in (response.Headers ?? "").Split(["\r\n", "\n"], StringSplitOptions.RemoveEmptyEntries))
        {
            var colon = line.IndexOf(':');

            if (colon > 0 && string.Equals(line[..colon].Trim(), name, StringComparison.OrdinalIgnoreCase))
                return line[(colon + 1)..].Trim();
        }

        return "";
    }

    private static async Task<byte[]> BodyAsync(PhotinoResourceResponse response)
    {
        if (response.FilePath is { Length: > 0 } file)
            return await File.ReadAllBytesAsync(file);

        Assert.NotNull(response.Body);
        await using var buffer = new MemoryStream();
        await response.Body!.CopyToAsync(buffer);
        return buffer.ToArray();
    }

    [Fact]
    public void Probe_and_thumbnail_describe_native_model_fixtures()
    {
        foreach (var name in new[] { "sample.stl", "sample.glb" })
        {
            var model = Fixture(name);
            var probe = RustNative.ModelProbe(model);

            Assert.NotNull(probe);
            using var info = JsonDocument.Parse(probe!);
            var root = info.RootElement;
            Assert.False(string.IsNullOrWhiteSpace(root.GetProperty("format").GetString()));
            Assert.True(root.GetProperty("meshes").GetInt32() > 0);
            Assert.True(root.GetProperty("vertices").GetInt32() > 0);
            Assert.True(root.GetProperty("triangles").GetInt32() > 0);
            Assert.True(root.GetProperty("materials").GetInt32() >= 0);
            Assert.True(root.GetProperty("animations").GetInt32() >= 0);
            Assert.True(root.GetProperty("width").GetDouble() > 0);
            Assert.True(root.GetProperty("height").GetDouble() > 0);
            Assert.True(root.GetProperty("depth").GetDouble() > 0);

            var thumbnail = RustNative.ModelThumbnail(model, 128);
            Assert.NotNull(thumbnail);
            Assert.True(thumbnail!.AsSpan().StartsWith(PngSignature));
        }

        var blend = Fixture("sample.blend");
        var blendProbe = RustNative.ModelProbe(blend);
        Assert.NotNull(blendProbe);
        using var blendInfo = JsonDocument.Parse(blendProbe!);
        Assert.Equal("blend", blendInfo.RootElement.GetProperty("format").GetString());
        Assert.Equal(2, blendInfo.RootElement.GetProperty("meshes").GetInt32());
        Assert.Equal(490, blendInfo.RootElement.GetProperty("vertices").GetInt32());
        Assert.Equal(972, blendInfo.RootElement.GetProperty("triangles").GetInt32());
        Assert.Equal(2, blendInfo.RootElement.GetProperty("materials").GetInt32());
        Assert.InRange(blendInfo.RootElement.GetProperty("width").GetDouble(), 1.99, 2.01);
        var blendThumbnail = RustNative.ModelThumbnail(blend, 128);
        Assert.NotNull(blendThumbnail);
        Assert.True(blendThumbnail!.AsSpan().StartsWith(PngSignature));

        var missing = Path.Combine(_root, "missing.glb");
        Assert.Null(RustNative.ModelProbe(missing));
        Assert.Null(RustNative.ModelThumbnail(missing, 128));
    }

    [Fact]
    public async Task Model_route_serves_full_file_and_ranges()
    {
        var directory = Path.Combine(_root, "model-route");
        Directory.CreateDirectory(directory);
        var path = Path.Combine(directory, "robot.glb");
        var bytes = Enumerable.Range(0, 64).Select(index => (byte)index).ToArray();
        await File.WriteAllBytesAsync(path, bytes);

        var full = await DataPlane.HandleAsync("/data/model", Query(path), null);
        Assert.Equal(200, full.StatusCode);
        Assert.Equal("model/gltf-binary", Header(full, "Content-Type"));
        Assert.Contains("Cache-Control: no-store", full.Headers ?? "");
        Assert.Contains("Accept-Ranges: bytes", full.Headers ?? "");
        Assert.Equal("64", Header(full, "Content-Length"));
        Assert.Equal(path, full.FilePath);
        Assert.Equal(bytes, await BodyAsync(full));

        var partial = await DataPlane.HandleAsync("/data/model", Query(path), "Range: bytes=4-9\r\n");
        Assert.Equal(206, partial.StatusCode);
        Assert.Contains("Cache-Control: no-store", partial.Headers ?? "");
        Assert.Equal("bytes 4-9/64", Header(partial, "Content-Range"));
        Assert.Equal("6", Header(partial, "Content-Length"));
        Assert.Equal(bytes[4..10], await BodyAsync(partial));

        var unsatisfied = await DataPlane.HandleAsync("/data/model", Query(path), "Range: bytes=100-\r\n");
        Assert.Equal(416, unsatisfied.StatusCode);
        Assert.Equal("bytes */64", Header(unsatisfied, "Content-Range"));
    }

    [Fact]
    public async Task Model_route_serves_sidecar_resources_and_rejects_escape()
    {
        var directory = Path.Combine(_root, "bundles");
        var nested = Path.Combine(directory, "textures");
        Directory.CreateDirectory(nested);
        var model = Path.Combine(directory, "scene.gltf");
        await File.WriteAllTextAsync(model, "{}");
        var buffer = new byte[] { 1, 2, 3, 4 };
        await File.WriteAllBytesAsync(Path.Combine(directory, "scene.bin"), buffer);
        var textureBytes = new byte[] { 0x89, 0x50, 0x4E, 0x47 };
        await File.WriteAllBytesAsync(Path.Combine(nested, "diffuse.png"), textureBytes);
        await File.WriteAllTextAsync(Path.Combine(directory, "scene.mtl"), "newmtl x");
        var secret = Path.Combine(_root, "secret.bin");
        await File.WriteAllBytesAsync(secret, new byte[] { 9, 9, 9 });

        var gltf = await DataPlane.HandleAsync("/data/model", Query(model), null);
        Assert.Equal(200, gltf.StatusCode);
        Assert.Equal("model/gltf+json", Header(gltf, "Content-Type"));

        var sidecar = await DataPlane.HandleAsync("/data/model", Query(model, "scene.bin"), null);
        Assert.Equal(200, sidecar.StatusCode);
        Assert.Equal("application/octet-stream", Header(sidecar, "Content-Type"));
        Assert.Equal(buffer, await BodyAsync(sidecar));

        var nestedTexture = await DataPlane.HandleAsync("/data/model", Query(model, "textures/diffuse.png"), null);
        Assert.Equal(200, nestedTexture.StatusCode);
        Assert.Equal("image/png", Header(nestedTexture, "Content-Type"));
        Assert.Equal(textureBytes, await BodyAsync(nestedTexture));

        var material = await DataPlane.HandleAsync("/data/model", Query(model, "scene.mtl"), null);
        Assert.Equal(200, material.StatusCode);
        Assert.Equal("text/plain", Header(material, "Content-Type"));

        var escape = await DataPlane.HandleAsync("/data/model", Query(model, "../secret.bin"), null);
        Assert.Equal(400, escape.StatusCode);

        var rooted = await DataPlane.HandleAsync("/data/model", Query(model, secret), null);
        Assert.Equal(400, rooted.StatusCode);

        var missing = await DataPlane.HandleAsync("/data/model", Query(model, "missing.bin"), null);
        Assert.Equal(404, missing.StatusCode);

        var missingModel = await DataPlane.HandleAsync("/data/model", Query(Path.Combine(directory, "nope.glb")), null);
        Assert.Equal(404, missingModel.StatusCode);

        var noPath = await DataPlane.HandleAsync("/data/model", "", null);
        Assert.Equal(400, noPath.StatusCode);
    }

    [Fact]
    public void Model_glb_wrapper_converts_and_frees_the_native_buffer()
    {
        var blend = Fixture("sample.blend");
        var glb = RustNative.ModelGlb(blend);

        Assert.NotNull(glb);
        Assert.True(glb!.Length > 20);
        Assert.Equal("glTF", Encoding.ASCII.GetString(glb, 0, 4));
        Assert.Equal(2u, BinaryPrimitives.ReadUInt32LittleEndian(glb.AsSpan(4)));
        Assert.Equal((uint)glb.Length, BinaryPrimitives.ReadUInt32LittleEndian(glb.AsSpan(8)));

        Assert.Null(RustNative.ModelGlb(Path.Combine(_root, "missing.blend")));

        var corrupt = Path.Combine(_root, "corrupt.blend");
        File.WriteAllText(corrupt, "not a blend");
        Assert.Null(RustNative.ModelGlb(corrupt));
    }

    [Fact]
    public async Task Model_route_converts_blend_to_glb_and_keeps_raw_serving()
    {
        var blend = Fixture("sample.blend");
        var response = await DataPlane.HandleAsync("/data/model", Query(blend, format: "glb"), null);

        Assert.Equal(200, response.StatusCode);
        Assert.Equal("model/gltf-binary", Header(response, "Content-Type"));
        Assert.Contains("Cache-Control: no-store", response.Headers ?? "");

        var bytes = await BodyAsync(response);
        Assert.True(bytes.Length > 20);
        Assert.Equal("glTF", Encoding.ASCII.GetString(bytes, 0, 4));
        Assert.Equal(2u, BinaryPrimitives.ReadUInt32LittleEndian(bytes.AsSpan(4)));
        Assert.Equal((uint)bytes.Length, BinaryPrimitives.ReadUInt32LittleEndian(bytes.AsSpan(8)));
        Assert.Equal(bytes.Length.ToString(), Header(response, "Content-Length"));

        var cached = await DataPlane.HandleAsync("/data/model", Query(blend, format: "glb"), null);
        Assert.Equal(200, cached.StatusCode);
        Assert.Equal(bytes, await BodyAsync(cached));

        var raw = await DataPlane.HandleAsync("/data/model", Query(blend), null);
        Assert.Equal(200, raw.StatusCode);
        Assert.Equal("application/octet-stream", Header(raw, "Content-Type"));
        Assert.Equal(await File.ReadAllBytesAsync(blend), await BodyAsync(raw));

        var noPath = await DataPlane.HandleAsync("/data/model", "?format=glb", null);
        Assert.Equal(400, noPath.StatusCode);

        var missing = await DataPlane.HandleAsync("/data/model",
            Query(Path.Combine(_root, "missing.blend"), format: "glb"), null);
        Assert.Equal(404, missing.StatusCode);

        var corrupt = Path.Combine(_root, "corrupt.blend");
        await File.WriteAllTextAsync(corrupt, "not a blend");
        var bad = await DataPlane.HandleAsync("/data/model", Query(corrupt, format: "glb"), null);
        Assert.Equal(415, bad.StatusCode);

        var notes = Path.Combine(_root, "notes.txt");
        await File.WriteAllTextAsync(notes, "hello");
        var unsupported = await DataPlane.HandleAsync("/data/model", Query(notes, format: "glb"), null);
        Assert.Equal(415, unsupported.StatusCode);
    }

    [Fact]
    public async Task Modelinfo_route_returns_probe_json()
    {
        var model = Fixture("sample.glb");
        var response = await DataPlane.HandleAsync("/data/modelinfo", Query(model), null);

        Assert.Equal(200, response.StatusCode);
        Assert.Equal("application/json; charset=utf-8", Header(response, "Content-Type"));
        Assert.Contains("Cache-Control: no-store", response.Headers ?? "");

        var json = Encoding.UTF8.GetString(await BodyAsync(response));
        using var info = JsonDocument.Parse(json);
        Assert.True(info.RootElement.GetProperty("vertices").GetInt32() > 0);

        var noPath = await DataPlane.HandleAsync("/data/modelinfo", "", null);
        Assert.Equal(400, noPath.StatusCode);

        var missing = await DataPlane.HandleAsync("/data/modelinfo", Query(Path.Combine(_root, "missing.glb")), null);
        Assert.Equal(404, missing.StatusCode);

        var junk = Path.Combine(_root, "junk.glb");
        await File.WriteAllTextAsync(junk, "not a model");
        var bad = await DataPlane.HandleAsync("/data/modelinfo", Query(junk), null);
        Assert.Equal(415, bad.StatusCode);
    }
}
