# Portfolio – Mathusan Mariathas

Persönliche Portfolio-Website, erstellt im Modul **Web Engineering** an der Berner Fachhochschule (BFH).

**Live:** https://mathusan2002.github.io/portfolio-page/

## Seiten
- `index.html` – Startseite mit Hero, Über mich, Skills (Chart.js), ausgewählten Projekten und Kontaktformular (sendet echte Nachrichten über Formspree)
- `lebenslauf.html` – Berufserfahrung, Ausbildung, Zertifikate und Sprachen als Zeitleiste, mit Lebenslauf als PDF zum Herunterladen
- `projekte.html` – alle Projekte mit Filter, Suche und Seitenwechsel; öffentliche Repositories kommen live über die GitHub API
- `datenschutz.html` – Datenschutzerklärung (Kontaktformular, Hosting, Rechte); verlinkt im Footer und unter dem Kontaktformular

## Technik
- HTML5, CSS3 (Grid, Flexbox, Media Queries, CSS-Variablen), Vanilla JavaScript
- [Chart.js](https://www.chartjs.org/) für das Skills-Diagramm
- GitHub REST API (Repositories + Sprachen pro Repository) mit Caching im `localStorage`
- Kontaktformular mit [Formspree](https://formspree.io/) (Versand per `fetch`, Statusmeldungen, Spam-Schutz)
- Formularvalidierung mit JavaScript
- Scroll-Animationen mit `IntersectionObserver`, berücksichtigt „reduzierte Bewegung“

## Struktur
```
index.html        Startseite
lebenslauf.html   Lebenslauf
projekte.html     Projekte
datenschutz.html  Datenschutzerklärung
README.md         diese Beschreibung
.gitignore        Dateien, die Git ignoriert
css/style.css     Design und Responsive-Regeln
docs/lebenslauf-mathusan-mariathas.pdf   Lebenslauf als PDF
img/favicon.svg   Tab-Symbol
img/profil.jpg    Profilbild
js/content.js     alle Texte und Daten (hier wird Inhalt geändert)
js/github.js      Anbindung an die GitHub API mit Cache
js/main.js        Navigation, Animationen, Diagramm, Formular, Filter
```
