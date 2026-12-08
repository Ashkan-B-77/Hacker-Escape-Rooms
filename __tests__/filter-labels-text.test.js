import {filterByLabelsAndText, getAllLabels} from "../js/filter-labels-text.js";

const challenges = [
    { id: 1, title: "Project: X of Doom", description: "Try your hardest", labels: ["linux", "web"] },
    { id: 2, title: "Cipher Room", description: "Crack the code", labels: ["web", "cryptography"] },
    { id: 3, title: "Kernel Panic", description: "Linux basics", labels: ["linux"] },
];

test("no filters returns everything", () => {
    const result = filterByLabelsAndText(challenges, { labels: [], text: "" });
    expect(result).toHaveLength(3);
});

test("a challenge must have all active labels", () => {
    const result = filterByLabelsAndText(challenges, { labels: ["linux", "web"], text: "" });
    expect(result.map((c) => c.id)).toEqual([1]);
});

test("text matches the description, ignoring case", () => {
    const result = filterByLabelsAndText(challenges, { labels: [], text: "CRACK" });
    expect(result.map((c) => c.id)).toEqual([2]);
});

test("nothing matching returns an empty array", () => {
    const result = filterByLabelsAndText(challenges, { labels: [], text: "zzz" });
    expect(result).toEqual([]);
});

test("getAllLabels returns unique sorted labels", () => {
    expect(getAllLabels(challenges)).toEqual(["cryptography", "linux", "web"]);
});

test("labels and text must both match", () => {
    const result = filterByLabelsAndText(challenges, { labels: ["linux"], text: "basics" });
    expect(result.map((c) => c.id)).toEqual([3]);
});

test("labels match but text does not return an empty array", () => {
    const result = filterByLabelsAndText(challenges, { labels: ["web"], text: "kernel" });
    expect(result).toEqual([]);
});

test("text matches the title and is trimmed", () => {
    const result = filterByLabelsAndText(challenges, { labels: [], text: "  cipher " });
    expect(result.map((c) => c.id)).toEqual([2]);
});

const modeTestChallenges = [
    {title: "Alpha", description: "first", labels: ["web", "ai"]},
    {title: "Beta", description: "second", labels: ["web"]},
    {title: "Gamma", description: "third", labels: ["ai"]},
    {title: "Delta", description: "fourth", labels: ["linux"]},
];

test("OR mode returns challenges that have at least one chosen label", () => {
    const result = filterByLabelsAndText(modeTestChallenges, {
        labels: ["web", "ai"],
        text: "",
        mode: "or",
    });
    expect(result.map((c) => c.title)).toEqual(["Alpha", "Beta", "Gamma"]);
});

test("OR mode with no chosen labels returns everything", () => {
    const result = filterByLabelsAndText(modeTestChallenges, {
        labels: [],
        text: "",
        mode: "or",
    });
    expect(result).toHaveLength(4);
});

test("AND mode returns only challenges that have all chosen labels", () => {
    const result = filterByLabelsAndText(modeTestChallenges, {
        labels: ["web", "ai"],
        text: "",
        mode: "and",
    });
    expect(result.map((c) => c.title)).toEqual(["Alpha"]);
});