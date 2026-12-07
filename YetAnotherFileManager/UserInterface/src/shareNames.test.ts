import {describe, expect, it} from "vitest";
import {shareTitle} from "./shareLocation";

const catalogue = {"device-1/share-1": {device: "RUQWE96XXZ9GSGO", share: "Downloads"}};

describe("shareTitle", () => {
    it("names a share instead of showing its id", () => {
        expect(shareTitle("yafm://share/device-1/share-1", catalogue)).toBe("Downloads");
    });

    it("keeps the folder that was opened below the share name", () => {
        expect(shareTitle("yafm://share/device-1/share-1/Kipfel/Texture", catalogue))
            .toBe("Downloads/Kipfel/Texture");
    });

    it("falls back to the id while the catalogue does not know the share yet", () => {
        expect(shareTitle("yafm://share/device-1/share-1", {})).toBe("share-1");
    });

    it("ignores a trailing separator", () => {
        expect(shareTitle("yafm://share/device-1/share-1/", catalogue)).toBe("Downloads");
    });

    it("leaves a local folder to its own naming", () => {
        expect(shareTitle("C:\\Users\\me\\Documents", catalogue)).toBeNull();
        expect(shareTitle("yafm://overview", catalogue)).toBeNull();
    });
});
