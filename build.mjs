// Genera le pagine HTML del sito a partire da dati.mjs e guide.mjs.
// Uso: node build.mjs   (nessuna dipendenza)
import fs from 'node:fs/promises';
import { social, avviso, temi, video } from './dati.mjs';
import { guide } from './guide.mjs';

const SITO = 'https://gemmazzione.github.io/captainvolt/';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ytUrl = (v) => v.tipo === 'short' ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`;
const dataIt = (d) => new Date(d + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'long' });

const icone = {
  quadro: '<svg viewBox="0 0 32 32" fill="none" stroke="#ff6a00" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="5" width="22" height="22" rx="3"/><path d="M10 11v10M16 11v10M22 11v10"/><path d="M8.5 14h3M14.5 18h3M20.5 14h3" stroke="#f5f0dc"/></svg>',
  presa: '<svg viewBox="0 0 32 32" fill="none" stroke="#ff6a00" stroke-width="2.4"><rect x="5" y="5" width="22" height="22" rx="6"/><circle cx="16" cy="16" r="7" stroke="#f5f0dc"/><circle cx="12.5" cy="16" r="1.3" fill="#ff6a00"/><circle cx="16" cy="16" r="1.3" fill="#ff6a00"/><circle cx="19.5" cy="16" r="1.3" fill="#ff6a00"/></svg>',
  contatore: '<svg viewBox="0 0 32 32" fill="none" stroke="#ff6a00" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="4" width="22" height="24" rx="3"/><rect x="9" y="8" width="14" height="7" rx="1.5" stroke="#f5f0dc"/><path d="M11 20h10M11 24h6"/></svg>',
  sole: '<svg viewBox="0 0 32 32" fill="none" stroke="#ff6a00" stroke-width="2.4" stroke-linecap="round"><circle cx="16" cy="11" r="4.5"/><path d="M16 2.5v2M8 11H6M26 11h-2M10.3 5.3l1.4 1.4M21.7 5.3l-1.4 1.4"/><path d="M6 29l3-10h14l3 10z" stroke="#f5f0dc"/><path d="M11 19l-1 10M21 19l1 10M7.5 24h17"/></svg>',
};
const svgYt = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.8 3.1z"/></svg>';
const svgTt = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.3 6.3 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.6 1.5V6.7a4.7 4.7 0 0 1-4.6-4.7z"/></svg>';
const svgPlay = '<svg viewBox="0 0 24 24" fill="#021d16" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';

function pagina({ r, titolo, descr, percorso, attivo, corpo, og = 'img/og.jpg', jsonld = '' }) {
  const url = SITO + percorso;
  const voce = (href, testo, id) => `<a href="${r}${href}"${attivo === id ? ' aria-current="page"' : ''}>${testo}</a>`;
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(descr)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="it_IT">
<meta property="og:site_name" content="Captain Volt">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(descr)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITO}${og}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#082b20">
<link rel="icon" href="${r}img/favicon.png">
<link rel="preload" href="${r}fonts/montserrat-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}css/style.css">
${jsonld}
</head>
<body>
<a class="salta" href="#contenuto">Vai al contenuto</a>
<header class="testata">
  <div class="wrap">
    <a class="marchio" href="${r}index.html"><img src="${r}img/avatar.webp" alt="" width="42" height="42">CAPTAIN VOLT</a>
    <nav class="menu" aria-label="Menu principale">
      ${voce('index.html#temi', 'Temi', 'temi')}
      ${voce('index.html#guide', 'Guide', 'guide')}
      ${voce('index.html#chi', 'Chi siamo', 'chi')}
      <a class="cta" href="${social.youtube}" rel="noopener">Iscriviti</a>
    </nav>
  </div>
</header>
<main id="contenuto">
${corpo}
</main>
<footer class="piede">
  <div class="wrap">
    <p class="avviso">${esc(avviso)}</p>
    <div class="righe">
      <span>© ${new Date().getFullYear()} Captain Volt · Spiegazioni di elettricità per la casa</span>
      <span class="social"><a href="${social.youtube}" rel="noopener">YouTube</a><a href="${social.tiktok}" rel="noopener">TikTok</a></span>
    </div>
    <p style="margin:0;font-size:.8rem">Questo sito non usa cookie né statistiche. I video si caricano da YouTube solo quando premi play.</p>
  </div>
</footer>
<script>
// Nasconde l'etichetta "In uscita" quando la data è passata.
document.querySelectorAll('[data-uscita]').forEach(function (el) {
  if (new Date(el.dataset.uscita + 'T18:00:00') <= new Date()) el.remove();
});
// Video YouTube caricato solo al click (niente cookie prima).
document.querySelectorAll('.lite').forEach(function (b) {
  b.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.id + '?autoplay=1&rel=0';
    f.title = b.dataset.titolo; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
    var d = document.createElement('div'); d.className = 'lite'; d.appendChild(f); b.replaceWith(d);
  }, { once: true });
});
</script>
</body>
</html>
`;
}

function copertina(v, r) {
  return v.cop ? `${r}img/${v.cop}` : `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
}

function scheda(v, r) {
  const uscita = `<span class="etichetta presto" data-uscita="${v.data}">In uscita il ${dataIt(v.data)}</span>`;
  const tag = '';
  const href = v.guida ? `${r}guide/${v.guida}.html` : ytUrl(v);
  const rel = v.guida ? '' : ' rel="noopener"';
  return `<a class="video" href="${href}"${rel}>
  <div class="cop"><img src="${copertina(v, r)}" alt="" loading="lazy" width="${v.tipo === 'short' ? 360 : 640}" height="${v.tipo === 'short' ? 640 : 360}">${tag}${uscita}</div>
  <div class="corpo"><h3>${esc(v.titolo)}</h3>${v.descr ? `<p>${esc(v.descr)}</p>` : ''}${v.guida ? '<p><strong>Leggi la guida →</strong></p>' : ''}</div>
</a>`;
}

function schedaTema(t, r) {
  const n = video.filter((v) => v.tema === t.id).length;
  return `<a class="tema" href="${r}temi/${t.id}.html">
  <span class="icona">${icone[t.icona]}</span>
  <h3>${esc(t.titolo)}</h3>
  <p>${esc(t.breve)}</p>
  <span class="conta">${n ? `${n} video →` : 'In arrivo →'}</span>
</a>`;
}

const bottoniSocial = `<div class="bottoni">
  <a class="btn yt" href="${social.youtube}" rel="noopener">${svgYt}Guarda su YouTube</a>
  <a class="btn tt" href="${social.tiktok}" rel="noopener">${svgTt}Seguici su TikTok</a>
</div>`;

// ---------- home ----------
const lunghi = video.filter((v) => v.tipo === 'lungo');
const short = video.filter((v) => v.tipo === 'short').sort((a, b) => b.data.localeCompare(a.data));
const home = pagina({
  r: '',
  percorso: '',
  titolo: 'Captain Volt — elettricità di casa spiegata semplice',
  descr: 'Salvavita, prese, quadro elettrico, consumi e fotovoltaico spiegati in modo semplice da un elettricista. Video brevi e guide pratiche, senza aprire niente.',
  jsonld: `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Captain Volt', url: SITO, logo: SITO + 'img/logo.webp', sameAs: [social.youtube, social.tiktok] })}</script>`,
  corpo: `
<section class="hero">
  <div class="wrap">
    <div class="testo">
      <span class="occhiello">Elettricità di casa</span>
      <h1>Capire l’impianto di casa, <em>senza rischi</em>.</h1>
      <p class="lead">Salvavita che scatta, presa che scalda, bolletta da decifrare: Captain Volt te lo spiega in modo semplice, con video brevi e guide pratiche. Tu guardi e capisci, gli interventi li lasci a chi è qualificato.</p>
      ${bottoniSocial}
    </div>
    <div class="figura"><img src="img/personaggio.webp" alt="Captain Volt, elettricista illustrato con gilet verde e cacciavite isolato arancione" width="720" height="863"></div>
  </div>
</section>

<section id="temi">
  <div class="wrap">
    <div class="sez-titolo"><div><h2>Scegli un tema</h2><p class="sottotitolo">I video divisi per argomento, dal quadro elettrico al fotovoltaico.</p></div></div>
    <div class="temi">${temi.map((t) => schedaTema(t, '')).join('\n')}</div>
  </div>
</section>

<section id="guide" style="background:#fff">
  <div class="wrap">
    <div class="sez-titolo"><div><h2>Le guide complete</h2><p class="sottotitolo">Ogni video lungo ha la sua guida scritta, da leggere con calma o da salvare.</p></div></div>
    <div class="griglia lunghi">${lunghi.map((v) => scheda(v, '')).join('\n')}</div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sez-titolo"><div><h2>Gli ultimi short</h2><p class="sottotitolo">Un minuto, un concetto. Escono ogni giorno alle 18:00 su YouTube e TikTok.</p></div><a class="btn vuoto" href="${social.youtube}/shorts" rel="noopener">Tutti gli short</a></div>
    <div class="griglia short">${short.slice(0, 6).map((v) => scheda(v, '')).join('\n')}</div>
  </div>
</section>

<section class="fascia" id="chi">
  <div class="wrap">
    <img src="img/avatar.webp" alt="" width="220" height="220">
    <div>
      <h2>Chi è Captain Volt</h2>
      <p>Captain Volt è il personaggio con cui un elettricista spiega l’impianto di casa a chi elettricista non è. Ogni video parte da un problema reale e risponde a tre domande: cosa sta succedendo, cosa puoi fare in sicurezza e quando chiamare un professionista.</p>
      <ul class="punti">
        <li>Nessuna istruzione per aprire prese, quadri o apparecchi.</li>
        <li>Numeri ed esempi dichiarati come tali, mai norme inventate.</li>
        <li>Linguaggio semplice, termini tecnici spiegati.</li>
      </ul>
    </div>
  </div>
</section>`,
});

// ---------- temi ----------
const pagineTemi = temi.map((t) => {
  const vt = video.filter((v) => v.tema === t.id);
  const vl = vt.filter((v) => v.tipo === 'lungo');
  const vs = vt.filter((v) => v.tipo === 'short');
  const vuoto = `<div class="box"><h3>Video in arrivo</h3><p style="margin:0">I primi video su questo tema escono a breve. Iscriviti al canale per non perderli.</p></div>`;
  return [`temi/${t.id}.html`, pagina({
    r: '../',
    percorso: `temi/${t.id}.html`,
    attivo: 'temi',
    titolo: `${t.titolo} — Captain Volt`,
    descr: t.intro,
    corpo: `
<div class="intesta"><div class="wrap">
  <p class="briciole"><a href="../index.html">Home</a> / <a href="../index.html#temi">Temi</a></p>
  <h1>${esc(t.titolo)}</h1>
  <p>${esc(t.intro)}</p>
</div></div>
<section><div class="wrap">
  ${vl.length ? `<div class="sez-titolo"><h2>Guide e video lunghi</h2></div><div class="griglia lunghi">${vl.map((v) => scheda(v, '../')).join('\n')}</div>` : ''}
  ${vs.length ? `<div class="sez-titolo" style="margin-top:46px"><h2>Short</h2></div><div class="griglia short">${vs.map((v) => scheda(v, '../')).join('\n')}</div>` : ''}
  ${vt.length ? '' : vuoto}
  <div style="margin-top:46px">${bottoniSocial.replace(/btn tt/, 'btn vuoto')}</div>
</div></section>`,
  })];
});

// ---------- guide ----------
const pagineGuide = guide.map((g) => {
  const v = video.find((x) => x.id === g.video);
  const t = temi.find((x) => x.id === g.tema);
  const altri = video.filter((x) => x.tema === g.tema && x.id !== g.video);
  const jsonld = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Article', headline: g.titolo, description: g.meta, inLanguage: 'it',
    image: SITO + 'img/' + v.cop, author: { '@type': 'Organization', name: 'Captain Volt' }, publisher: { '@type': 'Organization', name: 'Captain Volt' },
    video: { '@type': 'VideoObject', name: v.titolo, description: g.meta, thumbnailUrl: SITO + 'img/' + v.cop, uploadDate: v.data, embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, contentUrl: ytUrl(v) },
  })}</script>`;
  return [`guide/${g.id}.html`, pagina({
    r: '../',
    percorso: `guide/${g.id}.html`,
    attivo: 'guide',
    titolo: `${g.titolo} — Captain Volt`,
    descr: g.meta,
    og: 'img/' + v.cop,
    jsonld,
    corpo: `
<div class="intesta"><div class="wrap">
  <p class="briciole"><a href="../index.html">Home</a> / <a href="../temi/${t.id}.html">${esc(t.titolo)}</a></p>
  <h1>${esc(g.titolo)}</h1>
  <p>${esc(g.intro)}</p>
</div></div>
<section><div class="wrap guida">
  <article>
    <button class="lite" data-id="${v.id}" data-titolo="${esc(v.titolo)}" aria-label="Guarda il video: ${esc(v.titolo)}">
      <img src="../img/${v.cop}" alt="" width="640" height="360">
      <span class="play"><span>${svgPlay}</span></span>
    </button>
    <p class="nota-video">Il video si carica da YouTube solo quando premi play.<span data-uscita="${v.data}"> Disponibile dal ${dataIt(v.data)}.</span></p>
    ${g.corpo}
    <div class="box attenzione" style="margin-top:30px"><p><strong>Importante.</strong> ${esc(avviso)}</p></div>
  </article>
  <aside>
    <div class="box"><h3>In breve</h3><ul>${g.inBreve.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="box"><h3>Capitoli del video</h3><ol class="capitoli">${g.capitoli.map(([tm, l]) => `<li><time>${tm}</time><span>${esc(l)}</span></li>`).join('')}</ol></div>
    ${altri.length ? `<div class="box"><h3>Sullo stesso tema</h3><ul>${altri.map((x) => `<li><a href="${x.guida ? x.guida + '.html' : ytUrl(x)}"${x.guida ? '' : ' rel="noopener"'}>${esc(x.titolo)}</a></li>`).join('')}</ul></div>` : ''}
  </aside>
</div></section>`,
  })];
});

// ---------- 404, sitemap, robots ----------
const p404 = pagina({
  r: '/captainvolt/', percorso: '404.html', titolo: 'Pagina non trovata — Captain Volt', descr: 'Pagina non trovata.',
  corpo: `<div class="intesta"><div class="wrap"><h1>Questa pagina è saltata</h1><p>Come un salvavita: niente panico. <a style="color:var(--giallo)" href="/captainvolt/">Torna alla home</a>.</p></div></div>`,
});

const tutte = [['index.html', home], ...pagineTemi, ...pagineGuide, ['404.html', p404]];
for (const [file, html] of tutte) await fs.writeFile(new URL(file, import.meta.url), html);

const oggi = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${tutte.filter(([f]) => f !== '404.html').map(([f]) => `  <url><loc>${SITO}${f === 'index.html' ? '' : f}</loc><lastmod>${oggi}</lastmod></url>`).join('\n')}
</urlset>
`;
await fs.writeFile(new URL('sitemap.xml', import.meta.url), sitemap);
await fs.writeFile(new URL('robots.txt', import.meta.url), `User-agent: *\nAllow: /\nSitemap: ${SITO}sitemap.xml\n`);
console.log(`Generate ${tutte.length} pagine + sitemap.xml + robots.txt`);
