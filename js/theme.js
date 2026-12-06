const root=document.documentElement;
const toggle=document.getElementById("theme-toggle");

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    toggle.textContent=theme==="dark"?"Light": "Dark";
    localStorage.setItem("theme", theme);
}

const savedTheme=localStorage.getItem("theme");

const prefersDark=window.matchMedia("(prefers-color-scheme: dark)");

applyTheme(savedTheme ||(prefersDark ?"dark" : "light"));

toggle.addEventListener("click", () => {
    const currentTheme=root.getAttribute("data-theme")
    applyTheme(currentTheme==="dark" ?"light":"dark");
})