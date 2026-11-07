document.addEventListener("DOMContentLoaded", () => {
    const settingsBtn = document.getElementById("settingsBtn");
    const settingsMenu = document.getElementById("settingsMenu");
    const colorButton = document.getElementById("colorButton");

    if (!settingsBtn || !settingsMenu || !colorButton) {
        console.error("Einstellungen konnten nicht geladen werden: erforderliche Elemente fehlen.");
        return;
    }

    const bgColors = ["#191919", "#B8840A"];
    const headerColors = ["#ff2626", "#04466F"];
    const storedThemeIndex = Number(localStorage.getItem("themeIndex"));
    let themeIndex = Number.isInteger(storedThemeIndex)
        && storedThemeIndex >= 0
        && storedThemeIndex < bgColors.length
        ? storedThemeIndex
        : 0;

    function applyTheme(index) {
        document.body.style.backgroundColor = bgColors[index];
        const header = document.querySelector("header");
        if (header) {
            header.style.backgroundColor = headerColors[index];
        }
    }

    applyTheme(themeIndex);

    settingsBtn.addEventListener("click", () => {
        settingsMenu.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
        if (!settingsBtn.contains(e.target) && !settingsMenu.contains(e.target)) {
            settingsMenu.classList.remove("show");
        }
    });

    colorButton.addEventListener("click", () => {
        themeIndex = (themeIndex + 1) % bgColors.length;
        localStorage.setItem("themeIndex", themeIndex);
        applyTheme(themeIndex);
    });
});
