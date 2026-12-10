/**
 * The sidebar layout: which channels are grouped together and which sections are folded away.
 * Pure functions over plain data, so web and mobile edit it the same way; the client keeps the
 * current value, saves it (SetSidebarLayout) and rolls back when the server refuses.
 */

export const SIDEBAR_SECTIONS = [
  "quick",
  "starred",
  "radar",
  "channels",
  "threads",
  "dms",
  "neural",
  "automation",
  "armor",
] as const;
export type SidebarSection = (typeof SIDEBAR_SECTIONS)[number];

/** The server's limits (api internal/workspace/sidebar.go); the client stops short of them. */
export const MAX_CHANNEL_GROUPS = 30;
export const MAX_GROUP_NAME = 40;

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

export const EMPTY_SIDEBAR_LAYOUT: SidebarLayoutData = { groups: [], collapsed: [] };

/** A group name as it will be stored: trimmed, at most MAX_GROUP_NAME characters. */
export function cleanGroupName(name: string): string {
  return [...name.trim()].slice(0, MAX_GROUP_NAME).join("").trim();
}

/** Why a name cannot be used, in the words to show; undefined when it is fine. */
export function groupNameError(name: string): string | undefined {
  const trimmed = name.trim();
  if (!trimmed) return "Give the group a name.";
  if ([...trimmed].length > MAX_GROUP_NAME) return `Keep it to ${MAX_GROUP_NAME} characters or fewer.`;
  return undefined;
}

export function canAddGroup(layout: SidebarLayoutData): boolean {
  return layout.groups.length < MAX_CHANNEL_GROUPS;
}

function withoutChannel(groups: SidebarGroup[], channelId: string): SidebarGroup[] {
  return groups.map((g) =>
    g.channelIds.includes(channelId) ? { ...g, channelIds: g.channelIds.filter((c) => c !== channelId) } : g,
  );
}

/** The group a channel is in, if any. */
export function groupOf(layout: SidebarLayoutData, channelId: string): SidebarGroup | undefined {
  return layout.groups.find((g) => g.channelIds.includes(channelId));
}

export function isCollapsed(layout: SidebarLayoutData, key: string): boolean {
  return layout.collapsed.includes(key);
}

/** Adds a group at the end. Channels named in it leave whatever group they were in. */
export function createGroup(
  layout: SidebarLayoutData,
  id: string,
  name: string,
  channelIds: readonly string[] = [],
): SidebarLayoutData {
  const clean = cleanGroupName(name);
  if (!clean || !canAddGroup(layout) || layout.groups.some((g) => g.id === id)) return layout;
  const moving = [...new Set(channelIds)];
  let groups = layout.groups;
  for (const c of moving) groups = withoutChannel(groups, c);
  return { ...layout, groups: [...groups, { id, name: clean, channelIds: moving }] };
}

export function renameGroup(layout: SidebarLayoutData, id: string, name: string): SidebarLayoutData {
  const clean = cleanGroupName(name);
  if (!clean || !layout.groups.some((g) => g.id === id)) return layout;
  return { ...layout, groups: layout.groups.map((g) => (g.id === id ? { ...g, name: clean } : g)) };
}

/** Removes the group; its channels go back to being ungrouped. */
export function deleteGroup(layout: SidebarLayoutData, id: string): SidebarLayoutData {
  if (!layout.groups.some((g) => g.id === id)) return layout;
  return {
    groups: layout.groups.filter((g) => g.id !== id),
    collapsed: layout.collapsed.filter((k) => k !== id),
  };
}

/** Moves every channel of `fromId` to the end of `intoId` and removes `fromId`. */
export function mergeGroups(layout: SidebarLayoutData, fromId: string, intoId: string): SidebarLayoutData {
  if (fromId === intoId) return layout;
  const from = layout.groups.find((g) => g.id === fromId);
  const into = layout.groups.find((g) => g.id === intoId);
  if (!from || !into) return layout;
  const merged = [...new Set([...into.channelIds, ...from.channelIds])];
  return {
    groups: layout.groups
      .filter((g) => g.id !== fromId)
      .map((g) => (g.id === intoId ? { ...g, channelIds: merged } : g)),
    collapsed: layout.collapsed.filter((k) => k !== fromId),
  };
}

/** Puts a channel in a group (at the end), or with `null` takes it out of every group. */
export function moveChannel(
  layout: SidebarLayoutData,
  channelId: string,
  groupId: string | null,
): SidebarLayoutData {
  if (groupId !== null && !layout.groups.some((g) => g.id === groupId)) return layout;
  const groups = withoutChannel(layout.groups, channelId).map((g) =>
    g.id === groupId ? { ...g, channelIds: [...g.channelIds, channelId] } : g,
  );
  return { ...layout, groups };
}

/** Folds or unfolds a section or group. `collapsed` forces a state; left out, it flips. */
export function toggleCollapsed(
  layout: SidebarLayoutData,
  key: string,
  collapsed?: boolean,
): SidebarLayoutData {
  const now = layout.collapsed.includes(key);
  const want = collapsed ?? !now;
  if (want === now) return layout;
  return {
    ...layout,
    collapsed: want ? [...layout.collapsed, key] : layout.collapsed.filter((k) => k !== key),
  };
}

/** Forgets channels that no longer exist, and folded keys that name nothing. */
export function pruneLayout(
  layout: SidebarLayoutData,
  existingChannelIds: ReadonlySet<string>,
  /** Other foldable keys to keep, such as the ids of the workspace's groups. */
  otherKeys: Iterable<string> = [],
): SidebarLayoutData {
  let changed = false;
  const groups = layout.groups.map((g) => {
    const kept = g.channelIds.filter((c) => existingChannelIds.has(c));
    if (kept.length === g.channelIds.length) return g;
    changed = true;
    return { ...g, channelIds: kept };
  });
  const known = new Set<string>([...SIDEBAR_SECTIONS, ...groups.map((g) => g.id), ...otherKeys]);
  const collapsed = layout.collapsed.filter((k) => known.has(k));
  if (collapsed.length !== layout.collapsed.length) changed = true;
  return changed ? { groups, collapsed } : layout;
}

/**
 * A person's own groups as they show below the workspace's groups: a channel the workspace
 * already groups is shown there, so it leaves the personal group it is in. Empty personal
 * groups stay, so they can still be renamed or removed.
 */
export function personalGroupsBeside(
  personal: readonly SidebarGroup[],
  workspace: readonly SidebarGroup[],
): SidebarGroup[] {
  const taken = new Set(workspace.flatMap((g) => g.channelIds));
  if (taken.size === 0) return [...personal];
  return personal.map((g) =>
    g.channelIds.some((c) => taken.has(c))
      ? { ...g, channelIds: g.channelIds.filter((c) => !taken.has(c)) }
      : g,
  );
}

/** Whether two layouts say the same thing, for skipping a save that would change nothing. */
export function sameLayout(a: SidebarLayoutData, b: SidebarLayoutData): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
