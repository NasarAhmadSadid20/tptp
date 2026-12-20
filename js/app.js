const STORAGE_KEY = "snowPrankVisits_v1";

const form = document.getElementById("messageForm");
const nameInput = document.getElementById("nameInput");
const surprise = document.getElementById("surprise");
const surpriseTitle = document.getElementById("surpriseTitle");
const snow = document.getElementById("snow");

function readVisits() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function saveVisit(name) {
  const visits = readVisits();
  visits.push({
    name,
    openedAt: new Date().toISOString()
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(visits));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;

  saveVisit(name);
  surpriseTitle.textContent = `برفی زدمت ${name}!`;
  surprise.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  makeSnow();
});

function makeSnow() {
  snow.replaceChildren();
  for (let i = 0; i < 95; i++) {
    const flake = document.createElement("span");
    flake.className = "flake";
    flake.textContent = Math.random() > .5 ? "❄" : "✻";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${10 + Math.random() * 19}px`;
    flake.style.animationDuration = `${2.8 + Math.random() * 4.5}s`;
    flake.style.animationDelay = `${Math.random() * 2}s`;
    flake.style.setProperty("--move", `${-65 + Math.random() * 130}px`);
    snow.appendChild(flake);
  }
}

document.getElementById("againButton").addEventListener("click", () => {
  surprise.classList.add("hidden");
  document.body.style.overflow = "";
});

const adminPanel = document.getElementById("adminPanel");
document.getElementById("adminCorner").addEventListener("click", () => {
  renderAdmin();
  adminPanel.classList.remove("hidden");
});
document.getElementById("closeAdmin").addEventListener("click", () => {
  adminPanel.classList.add("hidden");
});
document.getElementById("clearVisits").addEventListener("click", () => {
  if (confirm("تمام آمار ذخیره‌شده در همین مرورگر پاک شود؟")) {
    localStorage.removeItem(STORAGE_KEY);
    renderAdmin();
  }
});

function renderAdmin() {
  const visits = readVisits().sort((a, b) => new Date(b.openedAt) - new Date(a.openedAt));
  document.getElementById("totalVisits").textContent = visits.length.toLocaleString("fa-AF");
  document.getElementById("uniqueNames").textContent =
    new Set(visits.map(v => v.name.trim().toLocaleLowerCase())).size.toLocaleString("fa-AF");

  const tbody = document.getElementById("visitRows");
  tbody.replaceChildren();
  if (!visits.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 2;
    cell.textContent = "هنوز کسی پیام را باز نکرده است.";
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }
  for (const visit of visits) {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    const timeCell = document.createElement("td");
    nameCell.textContent = visit.name;
    timeCell.textContent = new Intl.DateTimeFormat("fa-AF", {
      dateStyle: "medium", timeStyle: "short"
    }).format(new Date(visit.openedAt));
    row.append(nameCell, timeCell);
    tbody.appendChild(row);
  }
}
