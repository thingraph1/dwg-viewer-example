/**
 * Demo-site light/dark chrome. Sets `data-xv-theme` on <html> so both demo `--color-*`
 * tokens and viewer `--xv-*` tokens (from @x-viewer/core) follow the same switch.
 * Preference is stored in localStorage; default is dark.
 */
export const THEME_STORAGE_KEY = "xv-theme";
export const THEME_EVENT = "xv-theme-change";

const SVG_NS = "http://www.w3.org/2000/svg";

/** @typedef {"dark" | "light"} DemoTheme */

/**
 * @param {unknown} value
 * @returns {DemoTheme}
 */
export function normalizeTheme(value) {
    return value === "light" ? "light" : "dark";
}

/**
 * @returns {DemoTheme}
 */
export function getDemoTheme() {
    const fromDom = document.documentElement.getAttribute("data-xv-theme");
    if (fromDom === "light" || fromDom === "dark") {
        return fromDom;
    }
    try {
        return normalizeTheme(localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
        return "dark";
    }
}

/**
 * @param {DemoTheme} theme
 */
export function setDemoTheme(theme) {
    const next = normalizeTheme(theme);
    document.documentElement.setAttribute("data-xv-theme", next);
    document.documentElement.style.colorScheme = next;
    try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
        // private mode / quota
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
        themeColor.setAttribute("content", next === "light" ? "#f5f7fa" : "#090c14");
    }
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: { theme: next } }));
}

export function toggleDemoTheme() {
    setDemoTheme(getDemoTheme() === "light" ? "dark" : "light");
}

/** Apply stored (or default dark) theme. Safe to call more than once. */
export function applyStoredTheme() {
    setDemoTheme(getDemoTheme());
}

/**
 * VitePress-style appearance switch (pill + sliding sun/moon).
 * @param {{ sprite?: boolean }} [_options]
 */
export function createThemeToggle(_options = {}) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "demo-theme-toggle";
    button.setAttribute("role", "switch");

    const check = document.createElement("span");
    check.className = "demo-theme-toggle__check";
    const icons = document.createElement("span");
    icons.className = "demo-theme-toggle__icons";
    icons.setAttribute("aria-hidden", "true");
    icons.append(inlineIcon("sun"), inlineIcon("moon"));
    check.append(icons);
    button.append(check);

    const sync = () => {
        const dark = getDemoTheme() === "dark";
        button.title = dark ? "Switch to light theme" : "Switch to dark theme";
        button.setAttribute("aria-checked", dark ? "true" : "false");
    };
    sync();
    button.addEventListener("click", () => {
        toggleDemoTheme();
        sync();
    });
    window.addEventListener(THEME_EVENT, sync);
    return button;
}

function svgEl(name, attrs) {
    const el = document.createElementNS(SVG_NS, name);
    for (const [key, value] of Object.entries(attrs)) {
        el.setAttribute(key, value);
    }
    return el;
}

function inlineIcon(kind) {
    const svg = svgEl("svg", {
        class: `demo-theme-toggle__icon demo-theme-toggle__${kind}`,
        "aria-hidden": "true",
        viewBox: "0 0 24 24",
    });
    if (kind === "sun") {
        svg.append(
            svgEl("circle", { cx: "12", cy: "12", r: "4", fill: "none" }),
            svgEl("path", {
                d: "M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7",
                fill: "none",
            }),
        );
    } else {
        svg.append(
            svgEl("path", {
                d: "M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z",
                fill: "none",
            }),
        );
    }
    return svg;
}

applyStoredTheme();
