/**
 * Susdef · Admin & CMS Stories
 * ─────────────────────────────────
 * Page templates per il pannello di amministrazione e le pagine pubbliche
 * Fondazione per lo Sviluppo Sostenibile (susdef.it) — Tier T1.
 */

function templateStory({ src, label = '', state = '' }) {
  const iframe = document.createElement('iframe');
  Object.assign(iframe, { src, title: label });
  Object.assign(iframe.style, { width: '100%', height: '100vh', border: 'none', display: 'block' });
  iframe.setAttribute('data-state', state);
  return iframe;
}

export default {
  title: 'Susdef / Admin & CMS',
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'desktop' },
  },
};

/* ─── ADMIN BE ─── */

export const T1_Dashboard = {
  name: '★ T1 · Dashboard admin',
  render: () => templateStory({ src: 'page-templates/hederae-admin-t1-susdef.html', label: 'Susdef Admin · T1', state: 'Dashboard' }),
  parameters: {
    docs: { description: { story: `
**BE completo Susdef — pannello admin T1.**

Sidebar: Documenti 326 / Articoli Hub 148 / Progetti 385 / Aree tematiche 8 / Soci 214.
CO₂ widget susdef.it, AI pipeline 4 doc in elaborazione, team Giulia / Andrea / Marco / Sara.
    `.trim() } },
  },
};

export const CMS_Dashboard = {
  name: '★ CMS · Dashboard',
  render: () => templateStory({ src: 'page-templates/hederae-cms-dashboard-susdef.html', label: 'Susdef CMS · Dashboard', state: 'Home' }),
  parameters: {
    docs: { description: { story: `
**CMS Dashboard Susdef — vista Content Manager.**

Stat cards per collezione (Documenti / Progetti / Hub / Eventi), CO₂ widget +24%,
AI pipeline queue, quick create, recenti, workflow bar.
    `.trim() } },
  },
};

/* ─── CMS COLLEZIONI ─── */

export const CMS_Progetti = {
  name: '◆ CMS · Progetti',
  render: () => templateStory({ src: 'page-templates/hederae-cms-progetti.html', label: 'Susdef CMS · Progetti', state: 'Lista' }),
  parameters: {
    docs: { description: { story: `
**Lista + editor Progetti — flagship / edizione / una-tantum.**

Flagship container (Italy for Climate, Stati Generali) espandibili con edizioni annuali.
Una-tantum attivi e archiviati separati. Tipo pills cambiano i campi visibili.
Multi-chip aree tematiche con dot colorati, date inizio/fine, visibilità.
    `.trim() } },
  },
};

export const CMS_AreeTematiche = {
  name: '● CMS · Aree Tematiche',
  render: () => templateStory({ src: 'page-templates/hederae-cms-aree-tematiche.html', label: 'Susdef CMS · Aree Tematiche', state: 'Editor' }),
  parameters: {
    docs: { description: { story: `
**Editor Aree Tematiche — colore + pallino, zero gerarchia.**

8 aree flat, ognuna con un colore. Color picker live aggiorna la ruota SVG e tutti i badge.
Ruota interattiva: click su dot = selezione area. Toggle visibilità, slug URL.
    `.trim() } },
  },
};

/* ─── CMS EDITOR ─── */

export const CMS_EditorSplit = {
  name: '⇔ CMS · Editor split view',
  render: () => templateStory({ src: 'page-templates/hederae-cms-split-editor.html', label: 'Susdef CMS · Split Editor', state: 'Editor' }),
  parameters: {
    docs: { description: { story: `
**Split editor T1 — preview live sinistra, form destra.**
Tab: Contenuto / Config / SEO / AI / Workflow. Sync bidirezionale.
    `.trim() } },
  },
};

export const CMS_PageEditor = {
  name: '⇔ CMS · Page editor',
  render: () => templateStory({ src: 'page-templates/hederae-cms-page-editor.html', label: 'Susdef CMS · Page Editor', state: 'Editor' }),
};

export const CMS_GlobalsEditor = {
  name: '⚙ CMS · Globals editor',
  render: () => templateStory({ src: 'page-templates/hederae-cms-globals-editor.html', label: 'Susdef CMS · Globals', state: 'Globali' }),
};
