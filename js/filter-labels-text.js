// ---------------------------------------- functions ----------------------------------------
export function getAllLabels(challenges) {
    const labels = new Set();
    challenges.forEach(function (challenge) {
        challenge.labels.forEach(function (label) {
            labels.add(label);
        });
    });
    return [...labels].sort();
}

export function filterByLabelsAndText(challenges, filters) {
    const text = filters.text.trim().toLowerCase();
    const mode = filters.mode || "and";

    return challenges.filter(function (challenge) {
        const hasLabels =
            filters.labels.length === 0 ||
            (mode === "or"
                ? filters.labels.some(function (label) {
                    return challenge.labels.includes(label);
                })
                : filters.labels.every(function (label) {
                    return challenge.labels.includes(label);
                })
            );

        const matchesText =
            text.length < 3 ||
            challenge.title.toLowerCase().includes(text) ||
            challenge.description.toLowerCase().includes(text);

        return hasLabels && matchesText;
    });
}