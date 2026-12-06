const grid = document.getElementById("project-grid");

function renderProjects(list) {
    grid.innerHTML = "";
    if (list.length === 0) {
        grid.textContent = "No projects in this category yet.";
        return;
    }
    list.forEach(p => {
        const card = document.createElement("article");
        card.className = "card";

        const h3 = document.createElement("h3");
        h3.textContent = p.title;

        const desc = document.createElement("p");
        desc.textContent = p.description;

        const tags = document.createElement("p");
        tags.textContent = p.tags.join(" · ");

        const link = document.createElement("a");
        link.href = p.link;
        link.textContent = "View →";

        card.append(h3, desc, tags, link);
        grid.append(card);
    });
}

const filters = document.getElementById("filters");
const categories = ["all", ...new Set(projects.map(p => p.category))];

categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.textContent = cat;
    btn.dataset.category = cat;
    
    btn.setAttribute("aria-pressed", "false");
    
    if (cat === "all") {
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
    }
    filters.append(btn);
});

filters.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const cat = btn.dataset.category;

    const result = cat === "all" ? projects : projects.filter(p => p.category === cat);
    renderProjects(result);

    filters.querySelectorAll("button").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
    });
    
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
});


renderProjects(projects);