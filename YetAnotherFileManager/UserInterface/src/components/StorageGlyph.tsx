import {CloudIcon, DriveIcon, ServerIcon, TerminalIcon} from "./Icons";

/** The fields a drive entry shares with the storage-location helpers below. */
export interface StorageLike {
    kind?: string;
    provider?: string | null;
    format?: string | null;
}

const ProviderLabels: Record<string, string> = {
    onedrive: "OneDrive",
    "google-drive": "Google Drive",
    dropbox: "Dropbox",
    icloud: "iCloud Drive",
    nextcloud: "Nextcloud",
    owncloud: "ownCloud",
    pcloud: "pCloud",
    mega: "MEGA",
    box: "Box",
    wsl: "WSL",
    smb: "SMB",
    nfs: "NFS",
    ssh: "SSH",
    webdav: "WebDAV",
    afp: "AFP",
    seafile: "Seafile",
    "synology-drive": "Synology Drive",
    "proton-drive": "Proton Drive",
    filen: "Filen",
    kdrive: "kDrive",
    jottacloud: "Jottacloud",
    "yandex-disk": "Yandex Disk",
    koofr: "Koofr",
};

/** A real local volume has capacity and usage; discovered network/cloud/WSL roots have a type. */
export function isLocalStorage(drive: StorageLike): boolean {
    return !drive.kind || drive.kind === "volume";
}

/** The short source hint under a discovered location's name. */
export function storageProviderLabel(drive: StorageLike): string {
    if (drive.provider && ProviderLabels[drive.provider])
        return ProviderLabels[drive.provider];

    if (drive.format)
        return drive.format.toUpperCase();

    return drive.kind === "wsl" ? "WSL" : drive.kind === "cloud" ? "Cloud" : drive.kind === "network" ? "Network" : "";
}

/** The glyph that tells a network share, cloud folder and WSL distro apart from a disk. */
export function StorageGlyph({drive, size = 18}: {drive: StorageLike; size?: number}) {
    if (drive.kind === "cloud")
        return <CloudIcon size={size}/>;

    if (drive.kind === "wsl")
        return <TerminalIcon size={size}/>;

    if (drive.kind === "network")
        return <ServerIcon size={size}/>;

    return <DriveIcon size={size}/>;
}
