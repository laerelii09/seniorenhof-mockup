# Senecasa AG – Klickbares React-Mockup

## 1. Projektbeschreibung

Dieses Repository enthält das **klickbare, responsive React-Mockup** für die Neugestaltung des gemeinsamen Webauftritts der **Senecasa AG** (`www.senecasa.ch`) mit ihren beiden familiären Standorten:

- **Seniorenhof Iffwil** (*PFLEGT LÄBE IM DORF IFFWIL*) – Dorf 18, 3305 Iffwil · Tel. 031 761 09 55
- **Seniorenhuus Moosseedorf** (*PFLEGT LÄBE AM MOOSSEE*) – Badweg 5, 3302 Moosseedorf · Tel. 031 859 57 34

Das Mockup setzt auf einen ruhigen, bodenständigen Schweizer Auftritt mit viel Weissraum, klaren Linien, grossen authentischen Fotos, gut lesbarer Typografie (*Work Sans* ab 18 px), grossen Klickflächen (mind. 44×44 px) und Schweizer Rechtschreibung (`ss` statt `ß`). Die bestehenden Logofarben **Orange** und **Grün** werden warm und zurückhaltend als Akzente (Bernstein-Orange `#C9731A`, natürliches Salbei-/Olivgrün `#738832`) auf Naturweiss (`#FFFFFF` / `#F7F6F2`) und dem ruhigen grauen Header (`#ECECE8`) eingesetzt.

---

## 2. Tech-Stack

- **React 19** – Komponentenbasierte Benutzeroberfläche
- **Vite 6** – Schneller Entwicklungsserver und Produktions-Bundler
- **Tailwind CSS 4** – Utility-First Styling kombiniert mit zentralen Farbvariablen
- **React Router 7** – Vollständiges Client-Side-Routing für sämtliche Haupt- und Unterseiten
- **Lucide React** – Klare, gut erkennbare Icons
- **ESLint 9** – Automatisierte Code-Qualitäts- und Fehleranalyse

---

## 3. Ordnerstruktur

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions Workflow für Lint, Build & Asset-Check
├── public/
│   └── images/                 # Optimierte lokale Fotos & beide SVG-Logos
├── src/
│   ├── components/             # Wiederverwendbare UI-Bausteine (Header, HeroSlider, Footer, Layout, …)
│   ├── data/                   # Ausgelagerte Inhalte (Navigation, Standorte, News, Stellen, Angebote)
│   ├── pages/                  # Alle Haupt- und Unterseiten sauber getrennt
│   ├── styles/                 # Globale Styles & Marken-Farbvariablen
│   ├── App.jsx                 # Zentrale Routen-Konfiguration
│   └── main.jsx                # Einstiegspunkt
├── eslint.config.js            # ESLint-Konfiguration
├── index.html                  # HTML-Grundgerüst
├── package.json                # Abhängigkeiten & Scripts
└── vite.config.js              # Vite- & Tailwind-Konfiguration
```

---

## 4. Lokales Starten

Voraussetzung: **Node.js (v20 oder neuer)** und **npm**.

```bash
# 1. Repository klonen
git clone https://github.com/laerelii09/seniorenhof-mockup.git
cd seniorenhof-mockup

# 2. Abhängigkeiten installieren
npm install

# 3. Entwicklungsserver starten
npm run dev

# 4. Produktions-Build erstellen
npm run build
```

> **Hinweis für Windows PowerShell:** Falls `npm` wegen deaktivierter Skript-Ausführungsrichtlinien blockiert wird, verwenden Sie `npm.cmd install`, `npm.cmd run dev` und `npm.cmd run build`.

---

## 5. Qualitätssicherung & Fehleranalyse

Zur kontinuierlichen Qualitätssicherung stehen lokale Prüfskripte sowie ein automatisierter **GitHub Actions Workflow** (`.github/workflows/ci.yml`) bereit, der bei jedem `push` und `pull_request` auf `main` ausgeführt wird:

- **Linting & Code-Analyse (`npm run lint`)**: Erkennt ungenutzte Variablen, fehlerhafte React-Hooks und potenzielle Syntax- oder Laufzeitprobleme.
- **Build-Check (`npm run build`)**: Stellt sicher, dass das gesamte Projekt ohne fehlende Importe oder Bundling-Fehler kompiliert.
- **Asset-Prüfung**: Kontrolliert im CI-Durchlauf zusätzlich, dass beide SVG-Logos und zentrale Bilddateien vollständig im Build-Verzeichnis (`dist/images/`) vorhanden sind.
