# Susdef Design System

Design System per **Fondazione per lo Sviluppo Sostenibile** (susdef.it) — Tier T1.
Gestito dall'agente **Hederae** di Pianeta.Studio.

## Stack

- **Storybook 8** (`@storybook/html-vite`) — viewer delle pagine
- **Tailwind CSS 3** — utility classes
- **IBM Plex Sans / Mono / Serif** — famiglia font unica
- **GitHub Actions** → deploy automatico su GitHub Pages

## Avvio locale

```bash
npm install
npm run storybook
# → http://localhost:6006
```

## Build & deploy

```bash
npm run build-storybook
# Output in storybook-static/
# Deploy automatico su push a main via .github/workflows/deploy.yml
```

## Struttura

```
susdef-ds/
├── .storybook/        # Config Storybook
├── css/
│   └── global.css     # Tailwind + token CSS EPOS/Susdef
├── docs/
│   └── page-templates/ # HTML statici caricati in iframe
├── stories/
│   └── susdef/        # Stories Storybook
├── tailwind.config.js
└── .env.example       # Token e credenziali (mai committare .env)
```

## Pagine disponibili

| Story | Template | Descrizione |
|-------|----------|-------------|
| T1 · Dashboard admin | `hederae-admin-t1-susdef.html` | BE completo Susdef |
| CMS · Dashboard | `hederae-cms-dashboard-susdef.html` | Vista content manager |
| CMS · Progetti | `hederae-cms-progetti.html` | Lista + editor flagship/una-tantum |
| CMS · Aree Tematiche | `hederae-cms-aree-tematiche.html` | Color picker + ruota SVG live |
| CMS · Split editor | `hederae-cms-split-editor.html` | Preview + form bidirezionale |
| CMS · Page editor | `hederae-cms-page-editor.html` | Editor pagine |
| CMS · Globals editor | `hederae-cms-globals-editor.html` | Impostazioni globali sito |

## Token e accesso Figma

Per accedere ai file Figma Susdef, imposta il token in `.env`:

```bash
cp .env.example .env
# Aggiungi il tuo FIGMA_TOKEN in .env
```

Con Figma desktop: **Preferences → Enable Dev Mode MCP Server** per usare il MCP direttamente con l'agente Hederae.

## Agente Hederae

Questo repo è gestito dall'agente **Hederae** di Pianeta.Studio.
La memoria del progetto si trova in `../CLAUDE.md` e `../memory/`.

Tier architecture:

| Tier | Clienti | Collezioni |
|------|---------|------------|
| T1 | EPOS ERIC, Susdef | 7+ con AI pipeline |
| T2 | Fondazioni, NGO strutturate | 4–5 |
| T3 | Associazioni, PMI | 3 |
| T4 | Piccole imprese, studi | 2 |
