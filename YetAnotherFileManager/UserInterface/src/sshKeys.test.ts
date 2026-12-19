import {describe, expect, it} from "vitest";
import {isPublicKeyPath, sshKeyName} from "./sshKeys";

describe("SSH key helpers", () => {
    it("recognizes public key paths case-insensitively", () => {
        expect(isPublicKeyPath("id_ed25519.pub")).toBe(true);
        expect(isPublicKeyPath("C:\\Users\\me\\.ssh\\id_rsa.PUB")).toBe(true);
        expect(isPublicKeyPath("id_ed25519")).toBe(false);
        expect(isPublicKeyPath("")).toBe(false);
    });

    it("names a key from a Windows or POSIX path", () => {
        expect(sshKeyName("C:\\Users\\me\\.ssh\\id_ed25519")).toBe("id_ed25519");
        expect(sshKeyName("/home/me/.ssh/work_key")).toBe("work_key");
        expect(sshKeyName("/home/me/.ssh/key/")).toBe("key");
        expect(sshKeyName("key.pem")).toBe("key.pem");
    });
});
