/* =========================================================
   main.js – Die ganze Interaktivität der Website.
   Jede Funktion prüft zuerst, ob ihr Element auf der aktuellen
   Seite existiert. So kann dieselbe Datei auf allen drei Seiten
   eingebunden werden.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  setupNavigation();
  setYear();
  renderHeroStats();
  renderSkillGroups();
  renderSkillChart();
  renderFeaturedProjects();
  renderContactLinks();
  setupContactForm();
  renderTimeline("experience-list", CONTENT.experience, "experience");
  renderTimeline("education-list", CONTENT.education, "education");
  renderCertificates();
  renderLanguages();
  setupPrintButton();
  setupProjectsPage();
  setupScrollReveal(); // zuletzt, damit auch neu erzeugte Elemente animiert werden
});

/* ---------- Hilfsfunktionen ---------- */

// Erstellt ein HTML-Element mit Klasse und Text
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

// Sortiert Projekte nach Jahr, das neueste zuerst (ohne die Originalliste zu verändern)
function sortByYear(projects) {
  return projects.slice().sort(function (a, b) { return b.year - a.year; });
}

/* ---------- Navigation & Burger-Menü ---------- */

function setupNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".visually-hidden").textContent = open ? "Menü schliessen" : "Menü öffnen";
    document.body.classList.toggle("menu-open", open);
  }

  toggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("is-open"));
  });

  // Menü schliessen bei Klick auf einen Link, mit Escape oder bei Klick ausserhalb
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });
  document.addEventListener("click", function (event) {
    if (!header.contains(event.target)) setMenu(false);
  });

  // Kopfzeile bekommt beim Scrollen einen Hintergrund
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Aktuelle Seite in der Navigation markieren
  const currentFile = location.pathname.split("/").pop() || "index.html";
  nav.querySelectorAll("a").forEach(function (link) {
    const linkFile = link.getAttribute("href").split("#")[0];
    if (linkFile === currentFile && !link.getAttribute("href").includes("#")) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function setYear() {
  document.querySelectorAll(".js-year").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });
}

/* ---------- Einblend-Animation beim Scrollen ---------- */

function setupScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    elements.forEach(function (element) { element.classList.add("is-visible"); });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(function (element) { observer.observe(element); });
}

/* ---------- Startseite ---------- */

function renderHeroStats() {
  const list = document.getElementById("hero-stats");
  if (!list) return;
  CONTENT.stats.forEach(function (stat) {
    const item = createElement("li");
    item.append(createElement("strong", "", stat.value), createElement("span", "", stat.label));
    list.append(item);
  });
}

function renderSkillGroups() {
  const container = document.getElementById("skill-groups");
  if (!container) return;
  CONTENT.skillGroups.forEach(function (group) {
    const card = createElement("article", "card reveal");
    card.append(createElement("h3", "", group.title));
    const tags = createElement("ul", "tag-list");
    group.items.forEach(function (item) { tags.append(createElement("li", "tag", item)); });
    card.append(tags);
    container.append(card);
  });
}

function renderSkillChart() {
  const canvas = document.getElementById("skills-chart");
  if (!canvas || typeof Chart === "undefined") return;

  const styles = getComputedStyle(document.documentElement);
  const accent = styles.getPropertyValue("--accent").trim();
  const muted = styles.getPropertyValue("--muted").trim();
  const border = styles.getPropertyValue("--border").trim();

  new Chart(canvas, {
    type: "bar",
    data: {
      labels: CONTENT.skillChart.map(function (skill) { return skill.label; }),
      datasets: [{
        label: "Level",
        data: CONTENT.skillChart.map(function (skill) { return skill.level; }),
        backgroundColor: accent,
        borderRadius: 6,
        barThickness: 18
      }]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function (context) { return " Level " + context.raw + " von 5"; }
          }
        }
      },
      scales: {
        x: {
          min: 0, max: 5,
          ticks: { stepSize: 1, color: muted },
          grid: { color: border }
        },
        y: {
          ticks: { color: muted, font: { size: 13 } },
          grid: { display: false }
        }
      }
    }
  });
}

// Projekt-Karte erstellen (wird auf Startseite und Projektseite verwendet)
function createProjectCard(project) {
  const card = createElement("article", "card project-card reveal");

  const meta = createElement("p", "project-meta");
  meta.append(createElement("span", "badge", project.category), createElement("span", "", project.year));
  card.append(meta);

  card.append(createElement("h3", "", project.title));
  card.append(createElement("p", "muted", project.description));

  const tags = createElement("ul", "tag-list");
  project.tags.forEach(function (tag) { tags.append(createElement("li", "tag tag-small", tag)); });
  card.append(tags);

  // Nur Projekte mit Link bekommen einen Link und den Hover-Effekt
  if (project.link) {
    card.classList.add("has-link");
    const isGitHub = project.link.includes("github.com");
    const link = createElement("a", "link-arrow", isGitHub ? "Code auf GitHub" : "Mehr erfahren");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener";
    card.append(link);
  }
  return card;
}

function renderFeaturedProjects() {
  const container = document.getElementById("featured-projects");
  if (!container) return;
  sortByYear(CONTENT.projects.filter(function (project) { return project.featured; }))
    .slice(0, 3)
    .forEach(function (project) { container.append(createProjectCard(project)); });
}

function renderContactLinks() {
  const list = document.getElementById("contact-links");
  if (!list) return;
  const profile = CONTENT.profile;
  const links = [
    { label: "E-Mail", text: profile.email, href: "mailto:" + profile.email },
    { label: "LinkedIn", text: "Mathusan Mariathas", href: profile.linkedin }
  ];
  links.forEach(function (entry) {
    if (!entry.href) return; // z. B. LinkedIn noch leer
    const item = createElement("li");
    const link = createElement("a", "", entry.text);
    link.href = entry.href;
    if (entry.href.startsWith("http")) { link.target = "_blank"; link.rel = "noopener"; }
    item.append(createElement("span", "", entry.label), link);
    list.append(item);
  });
}

/* ---------- Kontaktformular mit Validierung ---------- */

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("form-status");

  // Prüft ein einzelnes Feld und zeigt eine passende Fehlermeldung
  function validateField(field) {
    const value = field.value.trim();
    let message = "";

    if (value === "") {
      message = "Bitte fülle dieses Feld aus.";
    } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      message = "Bitte gib eine gültige E-Mail-Adresse ein.";
    } else if (field.minLength > 0 && value.length < field.minLength) {
      message = "Deine Eingabe ist zu kurz. Bitte mindestens " + field.minLength + " Zeichen schreiben.";
    }

    const error = field.parentElement.querySelector(".form-error");
    error.textContent = message;
    field.setAttribute("aria-invalid", message ? "true" : "false");
    field.parentElement.classList.toggle("has-error", Boolean(message));
    return message === "";
  }

  const fields = form.querySelectorAll(".form-field input, .form-field textarea");
  const submitButton = form.querySelector("button[type='submit']");

  // Fehler sofort entfernen, sobald die Eingabe korrigiert wird
  fields.forEach(function (field) {
    field.addEventListener("blur", function () { validateField(field); });
    field.addEventListener("input", function () {
      if (field.parentElement.classList.contains("has-error")) validateField(field);
    });
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    let allValid = true;
    fields.forEach(function (field) {
      if (!validateField(field)) allValid = false;
    });

    if (!allValid) {
      status.textContent = "Bitte korrigiere die markierten Felder.";
      status.className = "form-status is-error";
      form.querySelector("[aria-invalid='true']").focus();
      return;
    }

    // GitHub Pages hat keinen eigenen Server. Darum schickt Formspree die Nachricht per E-Mail an mich.
    const formData = new FormData(form);
    formData.append("_subject", "Neue Nachricht über dein Portfolio von " + formData.get("name"));

    submitButton.disabled = true;
    submitButton.textContent = "Wird gesendet …";
    status.textContent = "";
    status.className = "form-status";

    try {
      const response = await fetch("https://formspree.io/f/" + CONTENT.profile.formspreeId, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error("Formspree antwortet mit Status " + response.status);

      status.textContent = "Danke! Deine Nachricht ist angekommen. Ich melde mich so schnell wie möglich.";
      status.className = "form-status is-success";
      form.reset();
    } catch (error) {
      status.textContent = "Das Senden hat leider nicht geklappt. Bitte versuche es später nochmals " +
        "oder schreib mir direkt an " + CONTENT.profile.email + ".";
      status.className = "form-status is-error";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Nachricht senden";
    }
  });
}

/* ---------- Lebenslauf ---------- */

function renderTimeline(listId, entries, type) {
  const list = document.getElementById(listId);
  if (!list) return;

  entries.forEach(function (entry) {
    const item = createElement("li", "timeline-item reveal");
    item.append(createElement("p", "timeline-period", entry.period));

    const card = createElement("div", "card");
    card.append(createElement("h3", "", type === "experience" ? entry.role : entry.title));
    card.append(createElement("p", "timeline-org", entry.org));

    if (entry.text) card.append(createElement("p", "muted", entry.text));
    if (entry.points) {
      const points = createElement("ul", "check-list");
      entry.points.forEach(function (point) { points.append(createElement("li", "", point)); });
      card.append(points);
    }
    item.append(card);
    list.append(item);
  });
}

function renderCertificates() {
  const container = document.getElementById("certificate-list");
  if (!container) return;
  CONTENT.certificates.forEach(function (certificate) {
    const card = createElement("div", "card cert-card reveal");
    card.append(createElement("h3", "", certificate.title), createElement("p", "muted small", certificate.org));
    container.append(card);
  });
}

function renderLanguages() {
  const list = document.getElementById("language-list");
  if (!list) return;
  CONTENT.languages.forEach(function (language) {
    const item = createElement("li", "reveal");
    const top = createElement("div", "language-top");
    top.append(createElement("strong", "", language.name), createElement("span", "muted small", language.level));
    const bar = createElement("div", "language-bar");
    const fill = createElement("span");
    fill.style.width = (language.value / 5) * 100 + "%";
    bar.append(fill);
    item.append(top, bar);
    list.append(item);
  });
}

function setupPrintButton() {
  document.querySelectorAll(".js-print").forEach(function (button) {
    button.addEventListener("click", function () { window.print(); });
  });
}

/* ---------- Projektseite: Filter, Suche, Pagination, GitHub API ---------- */

function setupProjectsPage() {
  const list = document.getElementById("project-list");
  if (!list) return;

  const PER_PAGE = 6;
  const state = { projects: sortByYear(CONTENT.projects), filter: "Alle", search: "", page: 1 };

  const filterContainer = document.getElementById("filter-buttons");
  const searchInput = document.getElementById("project-search");
  const countText = document.getElementById("project-count");
  const pagination = document.getElementById("pagination");

  function getCategories() {
    const categories = state.projects.map(function (project) { return project.category; });
    return ["Alle"].concat(Array.from(new Set(categories)));
  }

  function renderFilters() {
    filterContainer.innerHTML = "";
    getCategories().forEach(function (category) {
      const button = createElement("button", "filter-btn", category);
      button.type = "button";
      button.setAttribute("aria-pressed", String(category === state.filter));
      button.addEventListener("click", function () {
        state.filter = category;
        state.page = 1;
        renderFilters();
        renderList();
      });
      filterContainer.append(button);
    });
  }

  function getFilteredProjects() {
    const search = state.search.toLowerCase();
    return state.projects.filter(function (project) {
      const matchesFilter = state.filter === "Alle" || project.category === state.filter;
      const text = (project.title + " " + project.description + " " + project.tags.join(" ")).toLowerCase();
      return matchesFilter && text.includes(search);
    });
  }

  function renderList() {
    const filtered = getFilteredProjects();
    const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    state.page = Math.min(state.page, pageCount);
    const start = (state.page - 1) * PER_PAGE;

    list.innerHTML = "";
    filtered.slice(start, start + PER_PAGE).forEach(function (project) {
      const card = createProjectCard(project);
      card.classList.add("is-visible"); // keine Verzögerung beim Filtern
      list.append(card);
    });

    if (filtered.length === 0) {
      list.append(createElement("p", "muted empty-state", "Keine Projekte gefunden. Versuche einen anderen Filter."));
    }
    countText.textContent = filtered.length + (filtered.length === 1 ? " Projekt" : " Projekte");
    renderPagination(pageCount);
  }

  function renderPagination(pageCount) {
    pagination.innerHTML = "";
    if (pageCount <= 1) return;
    for (let page = 1; page <= pageCount; page++) {
      const button = createElement("button", "page-btn", String(page));
      button.type = "button";
      if (page === state.page) button.setAttribute("aria-current", "page");
      button.addEventListener("click", function () {
        state.page = page;
        renderList();
        list.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      pagination.append(button);
    }
  }

  searchInput.addEventListener("input", function () {
    state.search = searchInput.value.trim();
    state.page = 1;
    renderList();
  });

  // Zuerst eigene Projekte anzeigen, dann GitHub-Repositories ergänzen
  renderFilters();
  renderList();

  GitHubAPI.loadRepos(CONTENT.profile.githubUser)
    .then(function (result) {
      // Repositories, die schon als eigenes Projekt existieren, nicht doppelt anzeigen
      const knownLinks = CONTENT.projects.map(function (project) { return project.link; });
      const newRepos = result.projects.filter(function (repo) {
        return !knownLinks.includes(repo.repoUrl);
      });
      state.projects = sortByYear(CONTENT.projects.concat(newRepos));
      renderFilters();
      renderList();
    })
    .catch(function () {
      // GitHub nicht erreichbar: Es bleiben einfach die eigenen Projekte sichtbar
    });
}
