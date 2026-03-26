/**
 * Susdef · Pagine Pubbliche
 * ─────────────────────────────────────────
 * Frontend pubblico del sito susdef.it — Tier T1.
 * Gestito dall'agente Hederae di Pianeta.Studio.
 */

function templateStory({ src, label = '', state = '' }) {
  const iframe = document.createElement('iframe');
  Object.assign(iframe, { src, title: label });
  Object.assign(iframe.style, { width: '100%', height: '100vh', border: 'none', display: 'block' });
  iframe.setAttribute('data-state', state);
  return iframe;
}

export default {
  title: 'Susdef / Pagine Pubbliche',
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'desktop' },
  },
};

/* ─── HOMEPAGE ─── */

export const Home = {
  name: '🏠 Homepage',
  render: () => templateStory({ src: 'page-templates/susdef-home.html', label: 'Susdef · Homepage', state: 'Home' }),
  parameters: {
    docs: { description: { story: `
**Homepage susdef.it — con galassia animata GSAP.**

Hero dark green con galassia interattiva: 8 sfere colorate orbitanti (GSAP),
hover = espansione 3D + tooltip con nome area + conteggi.
Sezioni: Aree Tematiche (8 card), Hub (ultimi articoli), Progetti (featured + grid),
Numeri (4 kpi), Prossimi eventi, Footer completo.
    `.trim() } },
  },
};

/* ─── HUB ─── */

export const HubArticolo = {
  name: '📝 Hub · Articolo',
  render: () => templateStory({ src: 'page-templates/susdef-hub-articolo.html', label: 'Susdef Hub · Articolo', state: 'Articolo' }),
  parameters: {
    docs: { description: { story: `
**Dettaglio articolo Hub — layout editoriale completo.**

Hero brand con title, lead, meta-bar autore/data/lettura.
Layout a 2 colonne: corpo articolo (titoli, blockquote, callout, related-docs, tag) + sidebar sticky
(TOC con scroll-spy attivo, aree tematiche, articoli correlati).
Sezione "Altro dall'Hub" in fondo (3 card correlate).
    `.trim() } },
  },
};

export const HubEvento = {
  name: '📅 Hub · Evento',
  render: () => templateStory({ src: 'page-templates/susdef-hub-evento.html', label: 'Susdef Hub · Evento', state: 'Evento' }),
  parameters: {
    docs: { description: { story: `
**Dettaglio evento Hub — tabs Info / Feed live / Video / Gallery / Documenti.**

Hero con info-card (data, luogo, partecipanti), badge ibrido/online, CTA registrazione.
Tab Info: descrizione + agenda dettagliata (orari, relatori, pause).
Tab Feed: aggiornamenti live con avatar e timestamp.
Tab Video: griglia con thumbnail e durata.
Tab Gallery: masonry 14 foto.
Tab Documenti: lista con download diretto.
Sidebar: relatori, organizzatori, prossimi eventi.
    `.trim() } },
  },
};

/* ─── DOCUMENTI ─── */

export const DocumentiList = {
  name: '📚 Documenti · Lista',
  render: () => templateStory({ src: 'page-templates/susdef-documenti.html', label: 'Susdef · Documenti', state: 'Lista' }),
  parameters: {
    docs: { description: { story: `
**Repository documenti — 326 pubblicazioni — vista card/lista.**

Header hero con search bar integrata e toggle card/lista.
Filtri sticky: Tipo (Rapporti/Policy/Ricerca/Working Paper/Dataset), Area, Anno, Sort.
Vista card (3 colonne): tipo badge, titolo, descrizione, area dots, dimensione + download.
Vista lista: tabella ordinabile con badge tipo, anno, area dots, link download.
Paginazione.
    `.trim() } },
  },
};

export const DocumentoDetail = {
  name: '📄 Documenti · Dettaglio',
  render: () => templateStory({ src: 'page-templates/susdef-documento-detail.html', label: 'Susdef · Documento', state: 'Dettaglio' }),
  parameters: {
    docs: { description: { story: `
**Dettaglio documento — Italy for Climate 2025.**

Hero con copertina generata (colori brand), metadati completi (autori, anno, pagine, DOI, licenza).
Pulsante download prominente + cita.
Tab Abstract: testo + key findings (6 risultati evidenziati).
Tab Indice: capitoli espandibili con numeri di pagina.
Tab Documenti correlati: griglia 2x3.
Sidebar: statistiche (download/visualizzazioni/citazioni), aree tematiche, citazione copiabile, tag.
    `.trim() } },
  },
};

/* ─── AREE TEMATICHE ─── */

export const AreaTematica = {
  name: '🔵 Area Tematica · Dettaglio',
  render: () => templateStory({ src: 'page-templates/susdef-area-tematica.html', label: 'Susdef · Energia e Clima', state: 'Area' }),
  parameters: {
    docs: { description: { story: `
**Dettaglio area tematica — Energia e Clima (colore #4A8FD4).**

Hero colorato con stats (48 progetti, 92 doc, 148 articoli, 24 eventi).
Tab Info: descrizione, temi chiave, highlight box, progetti principali (4 card).
Sidebar: indicatori chiave 2024 (% rinnovabili, GW installati), altre aree.
Tab Feed: articoli filtrabili + top documenti.
Tab Eventi: lista con date e badge formato.
Tab Documenti: griglia 6 card.
    `.trim() } },
  },
};

/* ─── LA FONDAZIONE ─── */

export const Fondazione = {
  name: '🏛 La Fondazione',
  render: () => templateStory({ src: 'page-templates/susdef-fondazione.html', label: 'Susdef · La Fondazione', state: 'About' }),
  parameters: {
    docs: { description: { story: `
**La Fondazione — Chi siamo / Progetti / Soci / Team.**

Sub-nav con 6 sezioni (Chi siamo / Progetti / Aree Tematiche / Soci / Team / Europei).
Hero con mission quote del Presidente.
Storia: timeline dal 1993 (6 tappe chiave).
Team: griglia 4x2 con avatar colorati per area tematica.
Progetti: filtri (Tutti/In corso/Flagship/EU/Conclusi) + griglia 3x2 con tipo/status.
Soci: griglia 6x2 loghi (214 organizzazioni, +202 nascosti).
    `.trim() } },
  },
};

/* ─── PROGETTO ─── */

export const ProgettoDetail = {
  name: '◆ Progetto · Dettaglio',
  render: () => templateStory({ src: 'page-templates/susdef-progetto-detail.html', label: 'Susdef · Italy for Climate', state: 'Progetto' }),
  parameters: {
    docs: { description: { story: `
**Dettaglio progetto flagship — Italy for Climate.**

Hero con flagship badge, selettore edizioni (2025/2024/2023), status, area dots.
Main: descrizione strategica, obiettivi (3-card), risultati chiave 2025 (4 kpi),
documenti collegati, articoli Hub correlati.
Sidebar: info progetto (tipo, coordinatore, partner), edizioni espandibili, altri progetti.
    `.trim() } },
  },
};

/* ─── SEARCH ─── */

export const Search = {
  name: '🔍 Ricerca · Risultati',
  render: () => templateStory({ src: 'page-templates/susdef-search.html', label: 'Susdef · Ricerca', state: 'Search' }),
  parameters: {
    docs: { description: { story: `
**Pagina risultati ricerca — "cambiamento climatico" (47 risultati).**

Hero con search bar attiva e query visibile.
Layout 2 colonne: sidebar filtri + lista risultati.
Filtri: Tipo (Articoli/Documenti/Progetti/Eventi con count), Area (8 con dot), Anno.
Risultati misti (10): ogni card mostra tipo-badge colorato per area, title, snippet con
termine evidenziato in giallo, meta (data/autore), area dots.
Paginazione.
    `.trim() } },
  },
};

/* ─── COME ADERIRE ─── */

export const ComeAderire = {
  name: '✅ Come Aderire',
  render: () => templateStory({ src: 'page-templates/susdef-come-aderire.html', label: 'Susdef · Come Aderire', state: 'Membership' }),
  parameters: {
    docs: { description: { story: `
**Pagina membership — Come aderire a Susdef.**

Hero centrato con dual-CTA (aderisci ora + scopri benefici).
"Perché aderire": 3 card benefici (Accesso privilegiato / Visibilità / Networking).
"Tipi di membership": 3 tier — Sostenitore €1.500 / Partner €5.000 (evidenziato) / Premium €15.000.
"Soci attuali": griglia loghi 12 organizzazioni.
Form di contatto: Nome, Organizzazione, Email, Tipo membership, Messaggio, Submit.
    `.trim() } },
  },
};
