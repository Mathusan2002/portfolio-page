/* =========================================================
   github.js – Lädt meine öffentlichen Repositories über die
   GitHub REST API und speichert sie zwischen (Caching),
   damit die API nicht bei jedem Seitenaufruf neu gefragt wird.
   Die GitHub API erlaubt ohne Login nur 60 Anfragen pro Stunde.
   ========================================================= */

const GitHubAPI = (function () {
  const API = "https://api.github.com";
  const CACHE_KEY = "portfolio-github-repos";
  const CACHE_MINUTES = 60;

  // Daten aus dem localStorage lesen, wenn sie noch "frisch" sind
  function readCache() {
    try {
      const saved = JSON.parse(localStorage.getItem(CACHE_KEY));
      if (!saved) return null;
      const ageMinutes = (Date.now() - saved.time) / 60000;
      return ageMinutes < CACHE_MINUTES ? saved.data : null;
    } catch (error) {
      return null;
    }
  }

  function writeCache(data) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data: data }));
    } catch (error) {
      /* Speicher voll oder deaktiviert: dann eben ohne Cache */
    }
  }

  async function getJSON(url) {
    const response = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) {
      throw new Error("GitHub API antwortet mit Status " + response.status);
    }
    return response.json();
  }

  // Repository aus der API in das gleiche Format wie meine Projekte in content.js umwandeln
  function toProject(repo, languages) {
    const languageNames = Object.keys(languages);
    return {
      title: repo.name.replace(/[-_]/g, " "),
      category: "GitHub",
      year: new Date(repo.pushed_at).getFullYear(),
      description: repo.description || "Öffentliches Repository auf GitHub.",
      tags: languageNames.length ? languageNames : ["Code"],
      link: repo.homepage || repo.html_url,
      repoUrl: repo.html_url,
      stars: repo.stargazers_count,
      updated: repo.pushed_at
    };
  }

  // Hauptfunktion: liefert eine Liste von Projekten
  async function loadRepos(user) {
    const cached = readCache();
    if (cached) return { projects: cached, fromCache: true };

    const repos = await getJSON(API + "/users/" + user + "/repos?sort=pushed&per_page=30");
    const ownRepos = repos.filter(function (repo) { return !repo.fork; }).slice(0, 8);

    // Für jedes Repository zusätzlich die verwendeten Sprachen holen (Datenkombination)
    const projects = await Promise.all(
      ownRepos.map(async function (repo) {
        let languages = {};
        try {
          languages = await getJSON(repo.languages_url);
        } catch (error) {
          /* Sprachen sind optional */
        }
        return toProject(repo, languages);
      })
    );

    writeCache(projects);
    return { projects: projects, fromCache: false };
  }

  return { loadRepos: loadRepos };
})();
