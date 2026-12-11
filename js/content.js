/* =========================================================
   content.js – Alle Texte und Daten der Website an einem Ort.
   Wenn du etwas ändern willst (neuer Job, neues Projekt,
   neues Zertifikat), musst du nur diese Datei anpassen.
   Stellen mit "TODO" solltest du noch mit echten Infos füllen.
   ========================================================= */

const CONTENT = {
  profile: {
    name: "Mathusan Mariathas",
    email: "mathusan.mariathas@hotmail.com",
    githubUser: "Mathusan2002",
    linkedin: "https://www.linkedin.com/in/mathusan-mariathas-014184234",
    // Formspree: hier nur die ID aus deiner Formular-Adresse einsetzen.
    // Beispiel: Adresse https://formspree.io/f/abcdwxyz  ->  formspreeId: "abcdwxyz"
    formspreeId: "mwlblbrn"
  },

  // Kennzahlen im Hero-Bereich
  stats: [
    { value: "3+", label: "Jahre IT" },
    { value: "6", label: "Zertifikate" },
    { value: "4", label: "Sprachen" }
  ],

  // Skill-Gruppen (Tags) auf der Startseite
  skillGroups: [
    {
      title: "IT-Support & Infrastruktur",
      items: ["1st- & 2nd-Level-Support", "Windows & macOS", "Active Directory", "Entra ID", "Intune", "Exchange", "Zscaler", "Cisco & UniFi"]
    },
    {
      title: "Service Management",
      items: ["ITIL 4", "ServiceNow", "Incident- & Problem-Management", "Ticket-Triage & Eskalation", "Dokumentation"]
    },
    {
      title: "Business & Web",
      items: ["Requirements Engineering", "Projektmanagement (IPMA)", "SAP", "MS Office 365", "HTML, CSS & JavaScript", "GitHub"]
    }
  ],

  // Daten für das Chart.js-Diagramm (Selbsteinschätzung 1–5)
  skillChart: [
    { label: "IT-Support", level: 5 },
    { label: "Service Management", level: 4 },
    { label: "Microsoft 365 & Cloud", level: 3 },
    { label: "Netzwerk", level: 2 },
    { label: "Projekt & Requirements", level: 2 },
    { label: "Web-Entwicklung", level: 2 }
  ],

  // Berufserfahrung (neueste zuerst)
  experience: [
    {
      period: "06/2024 – heute",
      role: "IT-Supporter",
      org: "Securitas Gruppe",
      text: "1st- und 2nd-Level-Support für Anwenderinnen und Anwender in der DACH-Region.",
      points: [
        "Ticket-Triage, Eskalation sowie Incident- und Problem-Management",
        "24/7-Pikettdienst für geschäftskritische Anwendungen",
        "Benutzer- und Systemzugänge, Lizenzen, Hard- und Software verwalten",
        "Netzwerkkonfiguration über LAN-Portmanager und UniFi",
        "Security-Tickets in Zusammenarbeit mit Swisscom Security"
      ]
    },
    {
      period: "07/2023 – 05/2024",
      role: "IT-Champion",
      org: "Zürich Versicherungs-Gesellschaft AG",
      text: "Schnittstelle zwischen IT und Mitarbeitenden im Bereich Commissions & Support Services.",
      points: [
        "Tickets im IT Service Desk (1st & 2nd Level) bearbeiten und eskalieren",
        "Mitarbeit bei Systemmigrationen und Integrationen",
        "Handbücher verfassen und Generalagenturen technisch unterstützen",
        "Jährliche User-Revalidierung der Berechtigungsprofile"
      ]
    },
    {
      period: "08/2022 – 06/2023",
      role: "Assistent Immobilienmanagement",
      org: "Bundesamt für Bauten und Logistik (BBL)",
      text: "Administrative Unterstützung und IT-Ansprechperson der Abteilung.",
      points: [
        "Super User IT und First Level Support für GEVER",
        "Periodische Reports und Auftragscontrolling",
        "Führungsunterstützung für Portfoliomanager und Projektentwickler"
      ]
    },
    {
      period: "08/2019 – 07/2022",
      role: "Lernender Kaufmann EFZ",
      org: "Bundesamt für Bauten und Logistik (BBL)",
      text: "Kaufmännische Lehre mit Einsätzen in HR, Weiterbildung, Liegenschaften und Finanzen.",
      points: [
        "Arbeit mit SAP (RE-FX, Business Workplace) und Kreditorenprozessen",
        "IT-Support in den Kursräumen und Kursverwaltung"
      ]
    }
  ],

  // Aus- und Weiterbildung (neueste zuerst)
  education: [
    { period: "09/2026 – 08/2028", title: "BSc Digital Business & AI", org: "Berner Fachhochschule (BFH)" },
    { period: "10/2022 – 11/2025", title: "Dipl. Wirtschaftsinformatiker HF", org: "Ipso Bildung, Business School" },
    { period: "08/2019 – 07/2022", title: "Kaufmann EFZ", org: "Wirtschafts- und Kaderschule KV Bern (WKS)" }
  ],

  certificates: [
    { title: "ITIL 4 Foundation", org: "IT Service Management" },
    { title: "IPMA Level D", org: "Certified Project Management Associate" },
    { title: "CPRE Foundation Level", org: "IREB · Requirements Engineering" },
    { title: "Höheres Wirtschaftsdiplom", org: "VSK HWS" },
    { title: "DELF B1", org: "Französisch" },
    { title: "BEC Preliminary B1", org: "Business English" }
  ],

  languages: [
    { name: "Deutsch", level: "Muttersprache", value: 5 },
    { name: "Tamilisch", level: "Muttersprache", value: 5 },
    { name: "Englisch", level: "Gute Kenntnisse", value: 4 },
    { name: "Französisch", level: "Gute Kenntnisse", value: 3 }
  ],

  // Eigene Projekte (zusätzlich zu den GitHub-Repositories).
  // category: "Beruf", "Studium" oder "Web" -> daraus entstehen die Filter-Buttons.
  // featured: true -> erscheint auf der Startseite (genau 3 auswählen).
  projects: [
    {
      title: "Portfolio-Website",
      category: "Web",
      year: 2026,
      featured: true,
      description: "Die Seite, die du gerade anschaust. Selbst gebaut im Modul Web Engineering an der BFH, mit HTML, CSS und JavaScript.",
      tags: ["HTML", "CSS", "JavaScript", "API"],
      link: "https://github.com/Mathusan2002/portfolio-page"
    },
    {
      title: "Systemmigration Arbeitsplatz",
      category: "Beruf",
      year: 2024,
      featured: true,
      description: "Bei der Zürich Versicherung habe ich bei Systemumstellungen mitgeholfen. Ich habe neue Systeme getestet, Mitarbeitende beim Umstieg unterstützt und Anleitungen geschrieben. ",
      tags: ["IT-Support", "Migration", "Dokumentation"],
      link: ""
    },
    {
      title: "Diplomarbeit: Wissensmanagement-Tools",
      category: "Studium",
      year: 2025,
      featured: true,
      description: "In meiner Diplomarbeit habe ich drei Wissensmanagement-Tools der IT-SSG verglichen. Dafür habe ich Interviews geführt, Kriterien festgelegt und die Tools bewertet. Am Ende habe ich empfohlen, welches Tool zentral eingesetzt werden soll.",
      tags: ["Wissensmanagement", "Nutzwertanalyse", "ITIL"],
      link: ""
    },
    {
      title: "Servicedesk Dokumentation",
      category: "Beruf",
      year: 2025,
      featured: false,
      description: "Anleitungen für Fälle, die im Support der Securitas Gruppe immer wieder vorkommen, damit das Team sie schneller lösen kann.",
      tags: ["ITIL", "Wissensmanagement"],
      link: ""
    }
  ]
};
