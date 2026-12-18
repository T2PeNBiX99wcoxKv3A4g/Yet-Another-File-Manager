import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";

vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {
        available: false,
        request: vi.fn(),
    },
    DataClient: class {},
}));

vi.mock("./icons", () => ({dataBase: async () => "http://127.0.0.1:5000/tok/"}));

import {
    fetchModelInfo,
    modelGlbUrl,
    modelRequestUrl,
    modelResourceRequestUrl,
    modelResourceUrl,
    modelUrl,
    parseModelInfo,
    type ModelInfo,
} from "./models";
import {modelLoadPercent} from "../components/model/protocol";

const info: ModelInfo = {
    format: "stl",
    meshes: 2,
    vertices: 120,
    triangles: 60,
    materials: 1,
    animations: 0,
    width: 10.5,
    height: 4,
    depth: 2.25,
};

describe("model URL helpers", () => {
    it("builds encoded model URLs and strips trailing slashes from the base", () => {
        expect(modelRequestUrl("http://127.0.0.1:5000/tok///", "C:\\models\\a b&c.glb"))
            .toBe("http://127.0.0.1:5000/tok/model?path=C%3A%5Cmodels%5Ca%20b%26c.glb");
        expect(modelRequestUrl("", "/models/cube.stl"))
            .toBe("/model?path=%2Fmodels%2Fcube.stl");
        expect(modelRequestUrl("http://127.0.0.1:5000/tok///", "C:\\models\\a b&c.blend", "glb"))
            .toBe("http://127.0.0.1:5000/tok/model?path=C%3A%5Cmodels%5Ca%20b%26c.blend&format=glb");
    });

    it("resolves the model URL through the shared data base", async () => {
        await expect(modelUrl("C:\\a\\b.obj"))
            .resolves.toBe("http://127.0.0.1:5000/tok/model?path=C%3A%5Ca%5Cb.obj");
        await expect(modelUrl("C:\\a\\b.blend", "glb"))
            .resolves.toBe("http://127.0.0.1:5000/tok/model?path=C%3A%5Ca%5Cb.blend&format=glb");
        await expect(modelGlbUrl("C:\\a\\b.blend"))
            .resolves.toBe("http://127.0.0.1:5000/tok/model?path=C%3A%5Ca%5Cb.blend&format=glb");
    });

    it("encodes relative resources and normalizes their path", () => {
        expect(modelResourceUrl("http://127.0.0.1:5000/tok/", "C:\\m\\scene.gltf", "textures/wood%20grain.png"))
            .toBe("http://127.0.0.1:5000/tok/model?path=C%3A%5Cm%5Cscene.gltf&resource=textures%2Fwood%20grain.png");
        expect(modelResourceUrl("http://127.0.0.1:5000/tok", "C:\\m\\scene.obj", "textures\\..\\a.mtl"))
            .toBe("http://127.0.0.1:5000/tok/model?path=C%3A%5Cm%5Cscene.obj&resource=a.mtl");
    });

    it("rewrites loader resource requests back to the model route", () => {
        const base = "http://127.0.0.1:5000/tok";
        const model = "C:\\m\\scene.gltf";

        expect(modelResourceRequestUrl(base, model, "buffer.bin"))
            .toBe("http://127.0.0.1:5000/tok/model?path=C%3A%5Cm%5Cscene.gltf&resource=buffer.bin");
        expect(modelResourceRequestUrl(base, model, "http://127.0.0.1:5000/tok/tex/a%20b.png"))
            .toBe("http://127.0.0.1:5000/tok/model?path=C%3A%5Cm%5Cscene.gltf&resource=tex%2Fa%20b.png");
        expect(modelResourceRequestUrl(base, model, "data:image/png;base64,AAAA")).toBe("data:image/png;base64,AAAA");
        expect(modelResourceRequestUrl(base, model, "blob:http://127.0.0.1/abc")).toBe("blob:http://127.0.0.1/abc");
        expect(modelResourceRequestUrl(base, model, "https://cdn.example/tex.png")).toBe("https://cdn.example/tex.png");
        expect(modelResourceRequestUrl(base, model, "/data/other")).toBe("/data/other");
        expect(modelResourceRequestUrl(base, model, `${base}/model?path=x`)).toBe(`${base}/model?path=x`);
    });

    it("maps same-origin absolute requests when the data base is empty", () => {
        expect(modelResourceRequestUrl("", "/m.obj", "/tex/a.png"))
            .toBe("/model?path=%2Fm.obj&resource=tex%2Fa.png");
        expect(modelResourceRequestUrl("", "/m.obj", "/model?path=%2Fm.obj")).toBe("/model?path=%2Fm.obj");
        expect(modelResourceRequestUrl("", "/m.obj", "/data/thumb?path=x")).toBe("/data/thumb?path=x");
    });
});

describe("model probe helpers", () => {
    const fetchMock = vi.fn();

    beforeEach(() => {
        fetchMock.mockReset();
        vi.stubGlobal("fetch", fetchMock);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("fetches probe info from the encoded modelinfo route", async () => {
        fetchMock.mockResolvedValue(new Response(JSON.stringify(info), {
            status: 200,
            headers: {"Content-Type": "application/json"},
        }));

        await expect(fetchModelInfo("C:\\a b.stl")).resolves.toEqual(info);
        expect(fetchMock).toHaveBeenCalledWith(
            "http://127.0.0.1:5000/tok/modelinfo?path=C%3A%5Ca%20b.stl",
            {cache: "no-store"});
    });

    it("returns null on HTTP errors, rejections and malformed JSON", async () => {
        fetchMock.mockResolvedValue(new Response("nope", {status: 404}));
        await expect(fetchModelInfo("/a.stl")).resolves.toBeNull();

        fetchMock.mockRejectedValue(new Error("refused"));
        await expect(fetchModelInfo("/a.stl")).resolves.toBeNull();

        fetchMock.mockResolvedValue(new Response("not json", {status: 200}));
        await expect(fetchModelInfo("/a.stl")).resolves.toBeNull();
    });

    it("validates probe fields gracefully", () => {
        expect(parseModelInfo(null)).toBeNull();
        expect(parseModelInfo([])).toBeNull();
        expect(parseModelInfo("stl")).toBeNull();
        expect(parseModelInfo({format: 7, triangles: -3, vertices: "12", width: Number.NaN})).toEqual({
            format: "",
            meshes: 0,
            vertices: 0,
            triangles: 0,
            materials: 0,
            animations: 0,
            width: 0,
            height: 0,
            depth: 0,
        });
        expect(parseModelInfo({format: "obj", meshes: 1, triangles: 12.5})).toMatchObject({
            format: "obj",
            meshes: 1,
            triangles: 12.5,
            vertices: 0,
        });
    });
});

describe("model loading progress", () => {
    it("reports whole percent only while bytes arrive with a known length", () => {
        expect(modelLoadPercent({stage: "download", loaded: 0, total: 0})).toBeNull();
        expect(modelLoadPercent({stage: "download", loaded: 50, total: 0})).toBeNull();
        expect(modelLoadPercent({stage: "parse", loaded: 100, total: 100})).toBeNull();
        expect(modelLoadPercent({stage: "download", loaded: 0, total: 200})).toBe(0);
        expect(modelLoadPercent({stage: "download", loaded: 1, total: 200})).toBe(1);
        expect(modelLoadPercent({stage: "download", loaded: 99, total: 100})).toBe(99);
        expect(modelLoadPercent({stage: "download", loaded: 100, total: 100})).toBe(100);
    });

    it("clamps out-of-range figures", () => {
        expect(modelLoadPercent({stage: "download", loaded: 150, total: 100})).toBe(100);
        expect(modelLoadPercent({stage: "download", loaded: -5, total: 100})).toBe(0);
    });
});
