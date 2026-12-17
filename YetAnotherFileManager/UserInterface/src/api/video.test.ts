import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";

vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {
        available: false,
        request: vi.fn(),
    },
    DataClient: class {},
}));

vi.mock("./icons", () => ({dataBase: async () => null}));

import {fetchVideoInfo, videoStreamUrl, type VideoInfo} from "./files";

const info: VideoInfo = {
    durationMs: 12345,
    width: 640,
    height: 360,
    hasVideo: true,
    hasAudio: true,
    videoCodec: "h264",
    audioCodec: "aac",
};

describe("video stream helpers", () => {
    const fetchMock = vi.fn();

    beforeEach(() => {
        fetchMock.mockReset();
        vi.stubGlobal("fetch", fetchMock);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("builds an encoded loopback stream URL with clamped start and size", () => {
        expect(videoStreamUrl("http://127.0.0.1:5000/tok/", "C:\\clips\\a b&c.mkv", 1500.6, 800, 450))
            .toBe("http://127.0.0.1:5000/tok/video?path=C%3A%5Cclips%5Ca%20b%26c.mkv&start=1501&w=800&h=450");
        expect(videoStreamUrl("http://127.0.0.1:5000/tok", "/a.mp4", -20))
            .toBe("http://127.0.0.1:5000/tok/video?path=%2Fa.mp4&start=0&w=960&h=540");
        expect(videoStreamUrl("http://127.0.0.1:5000/tok", "/a.mp4", Number.NaN, 0, Number.POSITIVE_INFINITY))
            .toBe("http://127.0.0.1:5000/tok/video?path=%2Fa.mp4&start=0&w=1&h=540");
    });

    it("fetches probe info from the encoded info route", async () => {
        fetchMock.mockResolvedValue(new Response(JSON.stringify(info), {
            status: 200,
            headers: {"Content-Type": "application/json"},
        }));

        await expect(fetchVideoInfo("http://127.0.0.1:5000/tok/", "C:\\a b.mkv")).resolves.toEqual(info);
        expect(fetchMock).toHaveBeenCalledWith(
            "http://127.0.0.1:5000/tok/info?path=C%3A%5Ca%20b.mkv",
            {cache: "no-store"});
    });

    it("returns null when probe answers with an HTTP error or rejects", async () => {
        fetchMock.mockResolvedValue(new Response("nope", {status: 500}));
        await expect(fetchVideoInfo("http://127.0.0.1:5000/tok", "/a.mp4")).resolves.toBeNull();

        fetchMock.mockRejectedValue(new Error("connection refused"));
        await expect(fetchVideoInfo("http://127.0.0.1:5000/tok", "/a.mp4")).resolves.toBeNull();
    });
});
