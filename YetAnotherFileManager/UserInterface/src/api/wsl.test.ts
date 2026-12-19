import {describe, expect, it} from "vitest";
import {isWslLocation, isWslLocationAvailable, wslDistroOf} from "../wslLocation";

describe("WSL paths", () => {
    it("recognizes the modern and legacy WSL UNC servers", () => {
        expect(wslDistroOf("\\\\wsl.localhost\\Debian\\home\\me")).toBe("Debian");
        expect(wslDistroOf("\\\\wsl$\\Ubuntu")).toBe("Ubuntu");
        expect(wslDistroOf("//wsl.localhost/Debian/")).toBe("Debian");
        expect(wslDistroOf("\\\\wsl.localhost")).toBe("");
        expect(wslDistroOf("\\\\server\\share\\Debian")).toBeNull();
        expect(wslDistroOf("C:\\Users\\me")).toBeNull();
        expect(wslDistroOf("yafm://overview")).toBeNull();
    });

    it("marks WSL paths unavailable when the distribution is not installed", () => {
        expect(isWslLocation("\\\\wsl.localhost\\Debian")).toBe(true);
        expect(isWslLocation("C:\\Temp")).toBe(false);

        expect(isWslLocationAvailable("C:\\Temp", [])).toBe(true);
        expect(isWslLocationAvailable("\\\\wsl.localhost\\Debian\\home", ["Debian"])).toBe(true);
        expect(isWslLocationAvailable("\\\\wsl.localhost\\Debian", [" debian "])).toBe(true);
        expect(isWslLocationAvailable("\\\\wsl.localhost\\Debian", ["Ubuntu"])).toBe(false);
        expect(isWslLocationAvailable("\\\\wsl.localhost\\Debian", [])).toBe(false);
        expect(isWslLocationAvailable("\\\\wsl$\\Debian", [])).toBe(false);
        expect(isWslLocationAvailable("\\\\wsl.localhost", [])).toBe(false);
        expect(isWslLocationAvailable("\\\\wsl.localhost", ["Ubuntu"])).toBe(true);
    });
});
