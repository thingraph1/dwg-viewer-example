/* Blocking boot: apply stored theme before first paint. Keep in sync with demo/theme.js. */
(function () {
    var theme = "dark";
    try {
        var stored = localStorage.getItem("xv-theme");
        if (stored === "light" || stored === "dark") {
            theme = stored;
        }
    } catch (e) {
        /* ignore */
    }
    document.documentElement.setAttribute("data-xv-theme", theme);
    document.documentElement.style.colorScheme = theme;
})();
