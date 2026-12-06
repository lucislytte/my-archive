const KEY = "devlog";
const logList = document.getElementById("log-list");
const logForm = document.getElementById("log-form");

function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

function saveEntries(entries) {
  localStorage.setItem(KEY, JSON.stringify(entries));
}

function renderLog() {
  const entries = loadEntries();
  logList.innerHTML = "";

  if (entries.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No entries yet.";
    logList.append(li);
    return;
  }

  entries.forEach(entry => {
    const li = document.createElement("li");

    const h4 = document.createElement("h4");
    h4.textContent = entry.title;

    const date = document.createElement("p");
    date.textContent = new Date(entry.date).toLocaleString();

    const body = document.createElement("p");
    body.textContent = entry.body;

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.dataset.id = entry.id;

    li.append(h4, date, body, del);
    logList.append(li);
  });
}

logForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("log-title").value.trim();
  const body = document.getElementById("log-body").value.trim();
  if (!title || !body) return;

  const entries = loadEntries();
  entries.unshift({ id: Date.now(), title, body, date: new Date().toISOString() });
  saveEntries(entries);
  renderLog();
  logForm.reset();
});

logList.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const entries = loadEntries().filter(entry => entry.id !== id);
  saveEntries(entries);
  renderLog();
});

renderLog();