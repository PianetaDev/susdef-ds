/**
 * EPOS ERIC · Admin & CMS Stories
 * ─────────────────────────────────
 * Page templates per il pannello di amministrazione EPOS ERIC (T1).
 * Ogni story carica un HTML statico dentro un iframe full-viewport.
 */

const base = {
  width:  '100%',
  height: '100vh',
  border: 'none',
  display: 'block',
};

function templateStory({ src, label = '', state = '' }) {
  const iframe = document.createElement('iframe');
  Object.assign(iframe, { src, title: label });
  Object.assign(iframe.style, base);
  iframe.setAttribute('data-state', state);
  return iframe;
}

export default {
  title: 'EPOS / Admin & CMS',
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'desktop' },
  },
};

/* ─── T1 DASHBOARD ─── */

export const T1_Dashboard = {
  name: 'T1 · Dashboard',
  render: () => templateStory({ src: 'page-templates/hederae-admin-t1.html', label: 'EPOS Admin · Dashboard', state: 'Dashboard' }),
  parameters: {
    viewport: { defaultViewport: 'desktop' },
    docs: { description: { story: `
**Dashboard principale EPOS ERIC — BE completo T1.**

Sidebar con tutte le collezioni EPOS: Documenti, Pubblicazioni, News, Eventi, Servizi TCS, Organizzazioni, Pagine.
Stat cards, CO₂ widget (epos.eu), AI pipeline attiva, attività recente.
    `.trim() } },
  },
};

/* ─── CMS DASHBOARD ─── */

export const CMS_Dashboard = {
  name: 'CMS · Dashboard',
  render: () => templateStory({ src: 'page-templates/hederae-cms-dashboard.html', label: 'EPOS CMS · Dashboard', state: 'Home' }),
  parameters: {
    viewport: { defaultViewport: 'desktop' },
    docs: { description: { story: `
**CMS Dashboard EPOS — vista Content Manager.**

Nav: Pagine, News, Prodotti, Media, Pattern, Globali.
Stat cards per stato pubblicazione, CO₂ widget epos.it, quick create, recenti.
    `.trim() } },
  },
};

/* ─── EDITOR SPLIT VIEW ─── */

export const CMS_EditorSplit = {
  name: 'CMS · Editor split view',
  render: () => templateStory({ src: 'page-templates/hederae-cms-split-editor.html', label: 'EPOS CMS · Split Editor', state: 'Editor' }),
  parameters: {
    viewport: { defaultViewport: 'desktop' },
    docs: { description: { story: `
**Editor split view T1 — preview live + form.**

Preview sinistra (browser mockup live), form destra con tab Contenuto / Config / SEO / AI / Workflow.
Sync bidirezionale, AI tab per abstract e tag automatici.
    `.trim() } },
  },
};

/* ─── PAGE EDITOR ─── */

export const CMS_PageEditor = {
  name: 'CMS · Page editor',
  render: () => templateStory({ src: 'page-templates/hederae-cms-page-editor.html', label: 'EPOS CMS · Page Editor', state: 'Editor' }),
  parameters: {
    viewport: { defaultViewport: 'desktop' },
  },
};

/* ─── GLOBALS EDITOR ─── */

export const CMS_GlobalsEditor = {
  name: 'CMS · Globals editor',
  render: () => templateStory({ src: 'page-templates/hederae-cms-globals-editor.html', label: 'EPOS CMS · Globals', state: 'Globali' }),
  parameters: {
    viewport: { defaultViewport: 'desktop' },
  },
};
