import type {VisitEntry} from "../api/files";
import {type FindQuery, matchesName} from "../find";
import type {PageFind} from "./textSearch";

/** The history records matching the page search by their displayed name or absolute path. */
export function filterHistory(entries: VisitEntry[], find: PageFind | null | undefined): VisitEntry[] {
    if (!find?.open || find.query.trim().length === 0)
        return entries;

    const query: FindQuery = {query: find.query, matchCase: find.matchCase, regex: find.regex};

    return entries.filter((entry) =>
        matchesName(entry.name, query) || matchesName(entry.path, query));
}
