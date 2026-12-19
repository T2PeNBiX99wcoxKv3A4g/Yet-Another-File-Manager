import {describe, expect, it} from "vitest";
import {canPreview, previewKindOf} from "./preview";
import {GridRules, groupEntries, PreviewKindRules} from "./ui/grouping";

describe("preview kinds", () => {
    it.each([
        "cube.stl", "model.OBJ", "scan.ply", "scene.gltf", "scene.glb", "print.3mf",
        "rig.fbx", "block.dae", "old.3ds", "mesh.off", "print.amf", "avatar.vrm", "ar.usdz",
        "scene.blend",
    ])("classifies %s as a model", (name) => {
        expect(previewKindOf(name)).toBe("model");
        expect(canPreview(name)).toBe(true);
    });

    it("keeps non-model files unchanged", () => {
        expect(previewKindOf("photo.png")).toBe("image");
        expect(previewKindOf("pointer.cur")).toBe("image");
        expect(previewKindOf("pointer.CUR")).toBe("image");
        expect(canPreview("pointer.cur")).toBe(true);
        expect(previewKindOf("clip.mp4")).toBe("video");
        expect(previewKindOf("notes.txt")).toBeNull();
        expect(canPreview("notes.txt")).toBe(false);
    });
});

describe("model grouping rules", () => {
    it("includes models in the grid and preview-strip rules", () => {
        expect(GridRules.map((rule) => rule.id)).toEqual(["folders", "image", "video", "model", "files"]);
        expect(PreviewKindRules.find((rule) => rule.id === "model")?.label).toBe("models");
    });

    it("groups a model tile into the model section", () => {
        const items = [
            {name: "folder", isDirectory: true},
            {name: "cat.png", isDirectory: false},
            {name: "dog.glb", isDirectory: false},
            {name: "notes.txt", isDirectory: false},
        ];

        const grid = groupEntries(items, GridRules, (item) => item);
        expect(grid.map((group) => group.id)).toEqual(["folders", "image", "model", "files"]);

        const strip = groupEntries(items.filter((item) => !item.isDirectory), PreviewKindRules, (item) => item);
        expect(strip.map((group) => group.id)).toEqual(["image", "model"]);
    });
});
