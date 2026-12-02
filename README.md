# Portfolio – Mathusan Mariathas

Persönliche Portfolio-Website, erstellt im Modul **Web Engineering** an der Berner Fachhochschule (BFH).

**Live:** https://mathusan2002.github.io/portfolio-page/

## Seiten
- `index.html` – Startseite mit Hero, Über mich, Skills (Chart.js), ausgewählten Projekten und Kontaktformular
- `lebenslauf.html` – Berufserfahrung, Ausbildung, Zertifikate und Sprachen als Zeitleiste
- `projekte.html` – alle Projekte mit Filter, Suche und Seitenwechsel; öffentliche Repositories kommen live über die GitHub API

## Technik
- HTML5, CSS3 (Grid, Flexbox, Media Queries, CSS-Variablen), Vanilla JavaScript
- [Chart.js](https://www.chartjs.org/) für das Skills-Diagramm
- GitHub REST API (Repositories + Sprachen pro Repository) mit Caching im `localStorage`
- Formularvalidierung mit JavaScript
- Scroll-Animationen mit `IntersectionObserver`, berücksichtigt „reduzierte Bewegung“

## Struktur
```
index.html
lebenslauf.html
projekte.html
css/style.css     Design und Responsive-Regeln
js/content.js     alle Texte und Daten (hier wird Inhalt geändert)
js/github.js      Anbindung an die GitHub API mit Cache
js/main.js        Navigation, Animationen, Diagramm, Formular, Filter
img/favicon.svg   Tab-Symbol
img/profil.jpg    Profilbild auf der Startseite
```
