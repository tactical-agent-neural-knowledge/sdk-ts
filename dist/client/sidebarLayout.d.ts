/**
 * The sidebar layout: which channels are grouped together and which sections are folded away.
 * Pure functions over plain data, so web and mobile edit it the same way; the client keeps the
 * current value, saves it (SetSidebarLayout) and rolls back when the server refuses.
 */
export declare const SIDEBAR_SECTIONS: readonly ["quick", "starred", "radar", "channels", "threads", "dms", "neural", "automation", "armor"];
export type SidebarSection = (typeof SIDEBAR_SECTIONS)[number];
/** The server's limits (api internal/workspace/sidebar.go); the client stops short of them. */
export declare const MAX_CHANNEL_GROUPS = 30;
export declare const MAX_GROUP_NAME = 40;
export interface SidebarGroup {
    id: string;
    name: string;
    channelIds: string[];
}
export interface SidebarLayoutData {
    /** In display order. A channel is in at most one group. */
    groups: SidebarGroup[];
    /** Folded section keys and folded group ids. */
    collapsed: string[];
}
export declare const EMPTY_SIDEBAR_LAYOUT: SidebarLayoutData;
/** A group name as it will be stored: trimmed, at most MAX_GROUP_NAME characters. */
export declare function cleanGroupName(name: string): string;
/** Why a name cannot be used, in the words to show; undefined when it is fine. */
export declare function groupNameError(name: string): string | undefined;
export declare function canAddGroup(layout: SidebarLayoutData): boolean;
/** The group a channel is in, if any. */
export declare function groupOf(layout: SidebarLayoutData, channelId: string): SidebarGroup | undefined;
export declare function isCollapsed(layout: SidebarLayoutData, key: string): boolean;
/** Adds a group at the end. Channels named in it leave whatever group they were in. */
export declare function createGroup(layout: SidebarLayoutData, id: string, name: string, channelIds?: readonly string[]): SidebarLayoutData;
export declare function renameGroup(layout: SidebarLayoutData, id: string, name: string): SidebarLayoutData;
/** Removes the group; its channels go back to being ungrouped. */
export declare function deleteGroup(layout: SidebarLayoutData, id: string): SidebarLayoutData;
/** Moves every channel of `fromId` to the end of `intoId` and removes `fromId`. */
export declare function mergeGroups(layout: SidebarLayoutData, fromId: string, intoId: string): SidebarLayoutData;
/** Puts a channel in a group (at the end), or with `null` takes it out of every group. */
export declare function moveChannel(layout: SidebarLayoutData, channelId: string, groupId: string | null): SidebarLayoutData;
/** Folds or unfolds a section or group. `collapsed` forces a state; left out, it flips. */
export declare function toggleCollapsed(layout: SidebarLayoutData, key: string, collapsed?: boolean): SidebarLayoutData;
/** Forgets channels that no longer exist, and folded keys that name nothing. */
export declare function pruneLayout(layout: SidebarLayoutData, existingChannelIds: ReadonlySet<string>, 
/** Other foldable keys to keep, such as the ids of the workspace's groups. */
otherKeys?: Iterable<string>): SidebarLayoutData;
/**
 * A person's own groups as they show below the workspace's groups: a channel the workspace
 * already groups is shown there, so it leaves the personal group it is in. Empty personal
 * groups stay, so they can still be renamed or removed.
 */
export declare function personalGroupsBeside(personal: readonly SidebarGroup[], workspace: readonly SidebarGroup[]): SidebarGroup[];
/** Whether two layouts say the same thing, for skipping a save that would change nothing. */
export declare function sameLayout(a: SidebarLayoutData, b: SidebarLayoutData): boolean;
