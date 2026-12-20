import {describe, expect, it, vi} from "vitest";

vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {available: false, request: async () => ({})},
}));

import {isArchivePasswordError} from "./archivePassword";

describe("archive password error detection", () => {
    it.each([
        "This archive is encrypted. Enter its password.",
        "That password did not open the archive. Try again.",
        "此壓縮檔已加密，請輸入密碼。",
        "密碼無法開啟此壓縮檔，請再試一次。",
        "此压缩包已加密，请输入密码。",
        "密码无法打开此压缩包，请重试。",
        "このアーカイブは暗号化されています。パスワードを入力してください。",
        "パスワードではアーカイブを開けませんでした。もう一度入力してください。",
    ])("recognizes password failures in any interface language: %s", (message) => {
        expect(isArchivePasswordError(message)).toBe(true);
    });

    it("does not turn unsupported or damaged archive errors into password prompts", () => {
        expect(isArchivePasswordError("That archive format is not supported.")).toBe(false);
        expect(isArchivePasswordError("That archive format is not supported.\nencrypted XP3 entries are not supported")).toBe(false);
        expect(isArchivePasswordError("このアーカイブ形式はサポートされていません。")).toBe(false);
        expect(isArchivePasswordError("不支持此压缩格式。")).toBe(false);
        expect(isArchivePasswordError("不支援此壓縮格式。")).toBe(false);
        expect(isArchivePasswordError("This is a later part of a split archive; open its first part instead.")).toBe(false);
        expect(isArchivePasswordError("此壓縮檔已損壞。")).toBe(false);
        expect(isArchivePasswordError(null)).toBe(false);
    });
});
