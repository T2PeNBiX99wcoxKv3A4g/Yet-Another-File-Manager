import {describe, expect, it} from "vitest";
import type {VisitEntry} from "../api/files";
import {filterHistory} from "./historySearch";

const entries: VisitEntry[] = [
    {path: "C:\\Users\\Me\\Documents\\Report.txt", name: "Documents", isDirectory: true, at: 3},
    {path: "C:\\Users\\Me\\Pictures\\Holiday", name: "Pictures", isDirectory: true, at: 2},
    {path: "D:\\Projects\\History Notes", name: "History Notes", isDirectory: true, at: 1},
];

function query(query: string, matchCase = false, regex = false) {
    return {open: true, query, matchCase, regex, mode: "dim" as const, index: 0};
}

describe("history search", () => {
    it("searches the absolute path as well as the displayed name", () => {
        expect(filterHistory(entries, query("holiday")).map((entry) => entry.name)).toEqual(["Pictures"]);
        expect(filterHistory(entries, query("projects")).map((entry) => entry.name)).toEqual(["History Notes"]);
        expect(filterHistory(entries, query("history notes")).map((entry) => entry.name)).toEqual(["History Notes"]);
    });

    it("honours match case and regular expressions", () => {
        expect(filterHistory(entries, query("holiday")).map((entry) => entry.name)).toEqual(["Pictures"]);
        expect(filterHistory(entries, query("holiday", true))).toEqual([]);
        expect(filterHistory(entries, query("Holiday", true)).map((entry) => entry.name)).toEqual(["Pictures"]);
        expect(filterHistory(entries, query("Report\\.txt$", false, true)).map((entry) => entry.name))
            .toEqual(["Documents"]);
        expect(filterHistory(entries, query("[", false, true))).toEqual([]);
    });

    it("keeps every record while the search is closed or blank", () => {
        expect(filterHistory(entries, null)).toBe(entries);
        expect(filterHistory(entries, query("   "))).toBe(entries);
    });
});
