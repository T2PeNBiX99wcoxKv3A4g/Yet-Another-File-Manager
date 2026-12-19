import {describe, expect, it} from "vitest";
import {
    isSshLocation,
    parseSshLocation,
    sshLocation,
    sshTitle,
    type SshKnownConnection,
} from "./sshLocation";
import {parentLocation} from "./utils/format";
import {isViewLocation, parseLocation} from "./views";

const connections: SshKnownConnection[] = [
    {id: "conn-1", name: "Build Server"},
    {id: "my id", name: "My Server"},
];

describe("SSH locations", () => {
    it("recognizes the yafm://ssh scheme case-insensitively", () => {
        expect(isSshLocation("yafm://ssh/conn-1")).toBe(true);
        expect(isSshLocation("YAFM://SSH/conn-1/home")).toBe(true);
        expect(isSshLocation("yafm://share/device/share")).toBe(false);
        expect(isSshLocation("yafm://overview")).toBe(false);
        expect(isSshLocation("C:\\Users\\me")).toBe(false);
    });

    it("parses the connection id and the absolute remote path", () => {
        expect(parseSshLocation("yafm://ssh/conn-1")).toEqual({connectionId: "conn-1", path: "/"});
        expect(parseSshLocation("yafm://ssh/conn-1/")).toEqual({connectionId: "conn-1", path: "/"});
        expect(parseSshLocation("yafm://ssh/conn-1/home/user/notes"))
            .toEqual({connectionId: "conn-1", path: "/home/user/notes"});
        expect(parseSshLocation("yafm://share/device/share")).toBeNull();
        expect(parseSshLocation("yafm://")).toBeNull();
    });

    it("decodes encoded connection ids and remote segments", () => {
        expect(parseSshLocation("yafm://ssh/my%20id/home/a%20b/%E6%96%87%E6%A1%A3"))
            .toEqual({connectionId: "my id", path: "/home/a b/文档"});
        expect(parseSshLocation("yafm://ssh/conn-1/bad%ZZ")).toBeNull();
    });

    it("builds encoded locations and round-trips names with spaces or slashes", () => {
        expect(sshLocation("conn-1")).toBe("yafm://ssh/conn-1");
        expect(sshLocation("conn-1", "/")).toBe("yafm://ssh/conn-1");
        expect(sshLocation("conn-1", "/home/user name/文档"))
            .toBe("yafm://ssh/conn-1/home/user%20name/%E6%96%87%E6%A1%A3");
        expect(sshLocation("my id", "/home/a/b")).toBe("yafm://ssh/my%20id/home/a/b");

        const parsed = parseSshLocation(sshLocation("my id", "/home/a b/文档"));
        expect(parsed).toEqual({connectionId: "my id", path: "/home/a b/文档"});
    });
});

describe("sshTitle", () => {
    it("uses the saved connection name and only the current folder, not the whole path", () => {
        expect(sshTitle("yafm://ssh/conn-1", connections)).toBe("Build Server");
        expect(sshTitle("yafm://ssh/conn-1/home/user/notes", connections))
            .toBe("Build Server - notes");
        expect(sshTitle("yafm://ssh/conn-1/opt", connections)).toBe("Build Server - opt");
    });

    it("decodes the path and accepts a trailing separator", () => {
        expect(sshTitle("yafm://ssh/conn-1/home/my%20docs/", connections))
            .toBe("Build Server - my docs");
        expect(sshTitle("yafm://ssh/my%20id/", connections)).toBe("My Server");
    });

    it("falls back to the connection id while the profile is unknown", () => {
        expect(sshTitle("yafm://ssh/gone/opt", connections)).toBe("gone - opt");
        expect(sshTitle("yafm://ssh/conn-1", [])).toBe("conn-1");
    });

    it("leaves local, shared and page locations alone", () => {
        expect(sshTitle("C:\\Users\\me", connections)).toBeNull();
        expect(sshTitle("yafm://share/device/share", connections)).toBeNull();
        expect(sshTitle("yafm://overview", connections)).toBeNull();
        expect(sshTitle("yafm://ssh/", connections)).toBeNull();
    });
});

describe("parentLocation for SSH locations", () => {
    it("has no parent at the connection root", () => {
        expect(parentLocation("yafm://ssh/conn-1")).toBeNull();
        expect(parentLocation("yafm://ssh/conn-1/")).toBeNull();
    });

    it("walks up the remote path one folder at a time", () => {
        expect(parentLocation("yafm://ssh/conn-1/home/user/notes")).toBe("yafm://ssh/conn-1/home/user");
        expect(parentLocation("yafm://ssh/conn-1/home/user")).toBe("yafm://ssh/conn-1/home");
        expect(parentLocation("yafm://ssh/conn-1/home")).toBe("yafm://ssh/conn-1");
    });

    it("ignores trailing slashes and keeps encoded segments encoded", () => {
        expect(parentLocation("yafm://ssh/conn-1/home/user/")).toBe("yafm://ssh/conn-1/home");
        expect(parentLocation("yafm://ssh/conn-1/home/my%20docs/notes"))
            .toBe("yafm://ssh/conn-1/home/my%20docs");
        expect(parentLocation("yafm://ssh/my%20id/home")).toBe("yafm://ssh/my%20id");
    });
});

describe("views treat SSH locations as filesystem paths", () => {
    it("does not classify yafm://ssh as a built-in page", () => {
        expect(isViewLocation("yafm://ssh/conn-1")).toBe(false);
        expect(isViewLocation("YAFM://SSH/conn-1")).toBe(false);
        expect(isViewLocation("yafm://ssh/conn-1/home")).toBe(false);
        expect(parseLocation("yafm://ssh/conn-1/home")).toBe("yafm://ssh/conn-1/home");
    });
});
