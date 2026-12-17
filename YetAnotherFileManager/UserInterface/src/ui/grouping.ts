import type {LocalizationKey} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {previewKindOf, PreviewKindLabels} from "../preview";

/** What a grouping rule is allowed to look at: a name, and whether it is a folder. */
export interface GroupSubject {
    name: string;
    isDirectory: boolean;
}

/** One section a list can draw: the id it collects, its heading, and what belongs in it. */
export interface GroupRule<TLabel extends string = LocalizationKey> {
    id: string;
    label: TLabel;
    match: (subject: GroupSubject) => boolean;
}

/** A filled section, in the order the rules give. */
export interface EntryGroup<T, TLabel extends string = LocalizationKey> {
    id: string;
    label: TLabel;
    items: T[];
}

/** One rule per preview kind, so the grid and the strip above it name their sections alike. */
export const PreviewKindRules: GroupRule[] = PreviewKindLabels.map(({kind, label}) => ({
    id: kind,
    label: label as LocalizationKey,
    match: (subject) => !subject.isDirectory && previewKindOf(subject.name) === kind,
}));

/** Folders first, then pictures, videos and models, then everything else. */
export const GridRules: GroupRule[] = [
    {id: "folders", label: "folders", match: (subject) => subject.isDirectory},
    ...PreviewKindRules.filter((rule) => rule.id === "image" || rule.id === "video" || rule.id === "model"),
    {id: "files", label: "other_files", match: () => true},
];

/**
 * Splits items into the first matching section and drops the sections that stay empty. The caller
 * says through `describe` what each item is called and whether it is a folder, which is all the
 * rules need, so rows and recycle-bin entries group through the same code.
 */
export function groupEntries<T, TLabel extends string = LocalizationKey>(
    items: T[],
    rules: GroupRule<TLabel>[],
    describe: (item: T) => GroupSubject,
): EntryGroup<T, TLabel>[] {
    const groups = rules.map((rule) => ({id: rule.id, label: rule.label, items: [] as T[]}));

    for (const item of items) {
        const subject = describe(item);
        const index = rules.findIndex((rule) => rule.match(subject));

        if (index >= 0) groups[index].items.push(item);
    }

    return groups.filter((group) => group.items.length > 0);
}
