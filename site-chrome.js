// Shared compact topbar injector for x-viewer demo pages.
// Builds DOM nodes directly via createElement/textContent to match repository conventions.

import { createThemeToggle } from "./theme.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const REPO_URL = "https://github.com/thingraph1/dwg-viewer-example";
const DOCS_URL = "https://docs.thingraph.site/";
const WEBSITE_URL = "https://www.thingraph.site/";

function createIcon(id) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "tg-icon");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(SVG_NS, "use");
    use.setAttribute("href", `./images/icons.svg#${id}`);
    svg.appendChild(use);
    return svg;
}

function createLink({ href, icon, label, title, external }) {
    const a = document.createElement("a");
    a.className = "demo-topbar__link";
    a.href = href;
    a.title = title || label;
    if (external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
    }
    a.appendChild(createIcon(icon));
    const span = document.createElement("span");
    span.className = "demo-topbar__link-text";
    span.textContent = label;
    a.appendChild(span);
    return a;
}

function mountTopbar() {
    const body = document.body;
    if (!body || !body.dataset.demoTitle || document.querySelector(".demo-topbar")) {
        return;
    }

    const title = body.dataset.demoTitle;
    const docUrl = body.dataset.demoDoc || DOCS_URL;
    const sourceFile = body.dataset.demoSource || "";

    const header = document.createElement("header");
    header.className = "demo-topbar";

    const left = document.createElement("div");
    left.className = "demo-topbar__left";

    const brand = document.createElement("a");
    brand.className = "demo-topbar__brand";
    brand.href = "./index.html";
    brand.title = "x-viewer examples";

    const logo = document.createElement("img");
    logo.className = "demo-topbar__logo";
    logo.src = "./images/mark.png";
    logo.alt = "";
    logo.width = 22;
    logo.height = 22;

    const brandText = document.createElement("span");
    brandText.textContent = "x-viewer";
    brand.append(logo, brandText);

    const sep = document.createElement("span");
    sep.className = "demo-topbar__sep";

    const pageTitle = document.createElement("span");
    pageTitle.className = "demo-topbar__title";
    pageTitle.textContent = title;

    left.append(brand, sep, pageTitle);

    const nav = document.createElement("nav");
    nav.className = "demo-topbar__nav";
    nav.append(
        createLink({ href: "./index.html", icon: "tabler-arrow-left", label: "All examples" }),
        createLink({ href: docUrl, icon: "tabler-book", label: "Docs", external: true }),
        createLink({ href: WEBSITE_URL, icon: "tabler-world", label: "Website", external: true }),
        createLink({ href: REPO_URL, icon: "tabler-brand-github", label: "GitHub", external: true }),
    );
    if (sourceFile) {
        nav.append(
            createLink({
                href: `${REPO_URL}/blob/main/${sourceFile}`,
                icon: "tabler-code",
                label: "Source",
                external: true,
            }),
        );
    }
    nav.append(createThemeToggle());

    header.append(left, nav);
    body.prepend(header);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountTopbar);
} else {
    mountTopbar();
}
