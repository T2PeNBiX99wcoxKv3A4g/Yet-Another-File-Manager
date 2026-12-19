import {useSyncExternalStore} from "react";
import {latestSettings, subscribeSettings} from "./api/settings";
import type {SshKnownConnection} from "./sshLocation";

const NoConnections: readonly SshKnownConnection[] = [];

/**
 * The saved SSH connections, kept current by the settings store so tabs, menus and the path bar
 * show a connection's name instead of its id. The connections carry the same id as a location.
 */
export function useSshNames(): readonly SshKnownConnection[] {
    const settings = useSyncExternalStore(subscribeSettings, latestSettings, latestSettings);

    return settings?.sshConnections ?? NoConnections;
}
