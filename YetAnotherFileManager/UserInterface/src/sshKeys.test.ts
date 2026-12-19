import {describe, expect, it} from "vitest";
import type {SshConnection, SshKey} from "./api/settings";
import {isPublicKeyPath, releaseRemovedKeys, sshKeyName, sshKeyPathKey} from "./sshKeys";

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

    it("compares Windows key paths case-insensitively and keeps POSIX case", () => {
        expect(sshKeyPathKey("C:/Users/Me/.ssh/Id_Ed25519")).toBe("c:\\users\\me\\.ssh\\id_ed25519");
        expect(sshKeyPathKey("\\\\SERVER\\Share\\Key/")).toBe("\\\\server\\share\\key");
        expect(sshKeyPathKey("/home/me/.ssh/Work")).toBe("/home/me/.ssh/Work");
        expect(sshKeyPathKey("/home/me/.ssh/Work")).not.toBe(sshKeyPathKey("/home/me/.ssh/work"));
    });

    it("keeps a removed managed key usable by converting connections to its path", () => {
        const key = (id: string, path: string): SshKey => ({id, name: id, path});
        const connection = (id: string, keyId: string | null, keyPath: string | null = null): SshConnection => ({
            id,
            name: id,
            host: "example.com",
            port: 22,
            username: "me",
            auth: "key",
            keyPath,
            defaultPath: null,
            keyId,
        });

        const previous = [key("work", "/home/me/.ssh/work"), key("home", "/home/me/.ssh/id_ed25519")];
        const next = [key("home", "/home/me/.ssh/id_ed25519")];
        const connections = [connection("a", "work"), connection("b", "home"), connection("c", null, "/old/key")];

        expect(releaseRemovedKeys(connections, previous, next)).toEqual([
            {...connections[0], keyId: null, keyPath: "/home/me/.ssh/work"},
            connections[1],
            connections[2],
        ]);
        expect(releaseRemovedKeys(connections, previous, previous)).toBeNull();
        expect(releaseRemovedKeys(connections, previous, [key("other", "/other")]))
            .toEqual(connections.map((item) => item.keyId === null
                ? item
                : {...item, keyId: null, keyPath: previous.find((entry) => entry.id === item.keyId)!.path}));
    });
});
