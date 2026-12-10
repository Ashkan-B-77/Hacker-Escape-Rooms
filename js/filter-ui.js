import {getAllLabels} from "./filter-labels-text.js";

export function createFilterControls(challenges, onChange) {
    const state = {labels: [], text: "", mode: "and"};

    function update(changes) {
        Object.assign(state, changes);
        onChange({labels: [...state.labels], text: state.text, mode: state.mode});
    }

    // ----- search field -----
    const searchElement = document.createElement("div");
    searchElement.className = "filter-search";

    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.className = "filter-search__input";
    searchInput.placeholder = "Start typing to filter";
    searchInput.setAttribute("aria-label", "Search for keyword");

    searchInput.addEventListener("input", function () {
        update({text: searchInput.value});
    });

    searchElement.append(searchInput);

    // ----- label buttons -----
    const labelsElement = document.createElement("ul");
    labelsElement.className = "filter-labels";

    getAllLabels(challenges).forEach(function (label) {
        const item = document.createElement("li");

        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-labels__button";
        button.textContent = label;
        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", function () {
            const isActive = state.labels.includes(label);

            update({
                labels: isActive
                    ? state.labels.filter(function (l) { return l !== label; })
                    : [...state.labels, label],
            });

            button.setAttribute("aria-pressed", String(!isActive));
        });

        item.append(button);
        labelsElement.append(item);
    });

    // ----- AND / OR setting -----
    const modeElement = document.createElement("fieldset");
    modeElement.className = "filter-mode";

    const modeLegend = document.createElement("legend");
    modeLegend.className = "filter-mode__legend";
    modeLegend.textContent = "Tag matching";
    modeElement.append(modeLegend);

    [
        {value: "and", text: "Match all selected tags"},
        {value: "or", text: "Match any selected tag"},
    ].forEach(function (option) {
        const label = document.createElement("label");
        label.className = "filter-mode__option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "label-mode";
        radio.value = option.value;
        radio.checked = option.value === state.mode;

        radio.addEventListener("change", function () {
            update({mode: radio.value});
        });

        const text = document.createElement("span");
        text.textContent = option.text;
        label.append(radio, text);
        modeElement.append(label);
    });

    return {labelsElement, searchElement, modeElement};
}