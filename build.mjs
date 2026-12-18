// Genera le pagine HTML del sito a partire da dati.mjs, guide.mjs, guide-short.mjs e glossario.mjs.
// Uso: node build.mjs   (nessuna dipendenza)
import fs from 'node:fs/promises';
import { social, avviso, temi, video } from './dati.mjs';
import { guide as guideLunghe } from './guide.mjs';
import { schede } from './guide-short.mjs';
import { glossario } from './glossario.mjs';
import { corso, lezioni } from './accademia.mjs';
import { articoli } from './articoli.mjs';

// Ogni short con una scheda scritta punta alla sua pagina.
for (const sc of schede) { const v = video.find((x) => x.id === sc.video); if (v) v.guida = sc.id; }
const guide = [...guideLunghe, ...schede.map((sc) => ({ ...sc, breve: true }))];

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
    <a class="marchio" href="${r}index.html"><img src="${r}img/avatar.webp" alt="" width="42" height="42"><span>CAPTAIN VOLT</span></a>
    <nav class="menu" aria-label="Menu principale">
      ${voce('index.html#temi', 'Temi', 'temi')}
      ${voce('index.html#guide', 'Guide', 'guide')}
      ${voce('domande.html', 'Domande', 'domande')}
      ${voce('accademia.html', 'Accademia', 'accademia')}
      ${voce('glossario.html', 'Glossario', 'glossario')}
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
      <span class="social"><a href="${r}accademia.html">Accademia</a><a href="${r}glossario.html">Glossario</a><a href="${social.youtube}" rel="noopener">YouTube</a><a href="${social.tiktok}" rel="noopener">TikTok</a></span>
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
    var d = document.createElement('div'); d.className = b.className; d.appendChild(f); b.replaceWith(d);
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
    const href = v.guida ? `${r}guide/${v.guida}.html` : ytUrl(v);
  const rel = v.guida ? '' : ' rel="noopener"';
  return `<a class="video" href="${href}"${rel}>
  <div class="cop"><img src="${copertina(v, r)}" alt="" loading="lazy" width="${v.tipo === 'short' ? 360 : 640}" height="${v.tipo === 'short' ? 640 : 360}"></div>
  <div class="corpo">${uscita}<h3>${esc(v.titolo)}</h3>${v.descr ? `<p>${esc(v.descr)}</p>` : ''}${v.guida ? `<p class="leggi">${v.tipo === 'short' ? 'Leggi la scheda' : 'Leggi la guida'} →</p>` : ''}</div>
</a>`;
}

function schedaTema(t, r) {
  const n = video.filter((v) => v.tema === t.id).length;
  return `<a class="modulo${n ? ' acceso' : ''}" href="${r}temi/${t.id}.html">
  <span class="leva" aria-hidden="true"><span></span></span>
  <span class="icona">${icone[t.icona]}</span>
  <h3>${esc(t.titolo)}</h3>
  <p>${esc(t.breve)}</p>
  <span class="conta">${n ? `${n} video` : 'In arrivo'}</span>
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
      <h1>Capire l’impianto di casa, <em>senza rischi</em>.</h1>
      <p class="lead">Salvavita che scatta, presa che scalda, bolletta da decifrare: Captain Volt te lo spiega in modo semplice, con video brevi e guide pratiche. Tu guardi e capisci, gli interventi li lasci a chi è qualificato.</p>
      ${bottoniSocial}
    </div>
    <div class="figura"><img src="img/personaggio.webp" alt="Captain Volt, elettricista illustrato con gilet verde e cacciavite isolato arancione" width="720" height="863"></div>
  </div>
</section>

<section class="problemi" aria-labelledby="titolo-problemi">
  <div class="wrap">
    <div class="sez-titolo"><div><h2 id="titolo-problemi">Hai un problema? Parti da qui</h2><p class="sottotitolo">Scegli cosa sta succedendo: ti portiamo alla spiegazione giusta, con cosa puoi fare in sicurezza e quando chiamare un elettricista.</p></div></div>
    <ul class="sintomi">
      <li><a href="guide/contatore-stacca.html"><span>È saltata la corrente in tutta casa, ma nel quadro è tutto su</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>
      <li><a href="guide/salvavita-scatta.html"><span>Il salvavita è scattato e non resta su</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>
      <li><a href="guide/presa-calda.html"><span>Una presa o una spina è calda</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>
      <li><a href="guide/quadro-elettrico.html"><span>Non capisco cosa sono le levette del quadro</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>
      <li><a href="guide/multipresa-in-cascata.html"><span>Ho una multipresa attaccata a un’altra</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>
      <li><a href="guide/prolunga-avvolta.html"><span>La prolunga sul rullo si scalda</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>
      <li><a href="guide/tasto-test-salvavita.html"><span>Voglio verificare che il salvavita funzioni</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>
      <li><a href="guide/fotovoltaico.html"><span>Sto valutando il fotovoltaico</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>
    </ul>
  </div>
</section>

<section aria-labelledby="titolo-domande">
  <div class="wrap">
    <div class="sez-titolo"><div><h2 id="titolo-domande">Le domande più cercate</h2><p class="sottotitolo">Risposte dirette, scritte da un elettricista, ai dubbi più comuni su impianto, consumi e fotovoltaico.</p></div><a class="btn vuoto" href="domande.html">Tutte le domande</a></div>
    <ul class="elenco-domande">${articoli.slice(0, 6).map((a) => `<li><a href="domande/${a.id}.html"><strong>${esc(a.titolo)}</strong><span>${esc(a.risposta.split('. ')[0])}.</span></a></li>`).join('')}</ul>
  </div>
</section>

<section class="accademia-home" aria-labelledby="titolo-accademia">
  <div class="wrap">
    <div class="acc-testo">
      <h2 id="titolo-accademia">Accademia Captain Volt</h2>
      <p>Un corso base gratuito in ${lezioni.length} lezioni brevi: unità di misura, quadro elettrico, cosa fare quando salta la corrente, prese e multiprese, sicurezza e fotovoltaico. Ogni lezione finisce con un quiz. Niente iscrizione.</p>
      <a class="btn yt" href="accademia.html">Inizia il corso</a>
    </div>
    <ol class="acc-elenco">${lezioni.map((l, i) => `<li><a href="accademia/${l.id}.html"><span class="n">${i + 1}</span><span>${esc(l.titolo)}</span></a></li>`).join('')}</ol>
  </div>
</section>

<section id="temi">
  <div class="wrap">
    <div class="sez-titolo"><div><h2>Scegli un tema</h2><p class="sottotitolo">I video divisi per argomento, dal quadro elettrico al fotovoltaico.</p></div></div>
    <div class="quadro">${temi.map((t) => schedaTema(t, '')).join('\n')}</div>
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
    <div class="sez-titolo"><div><h2>Gli ultimi short</h2><p class="sottotitolo">Un minuto, un concetto, e per ognuno una scheda scritta. Escono alle 18:00 su YouTube e TikTok.</p></div><a class="btn vuoto" href="${social.youtube}/shorts" rel="noopener">Tutti gli short</a></div>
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
  ${(() => { const at = articoli.filter((a) => a.tema === t.id); return at.length ? `<div class="sez-titolo" style="margin-top:46px"><h2>Domande frequenti</h2></div><ul class="elenco-domande">${at.map((a) => `<li><a href="../domande/${a.id}.html"><strong>${esc(a.titolo)}</strong><span>${esc(a.meta)}</span></a></li>`).join('')}</ul>` : ''; })()}
  ${vt.length || articoli.some((a) => a.tema === t.id) ? '' : vuoto}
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
  const player = `<div class="video-wrap${g.breve ? ' verticale' : ''}">
    <button class="lite${g.breve ? ' verticale' : ''}" data-id="${v.id}" data-titolo="${esc(v.titolo)}" aria-label="Guarda il video: ${esc(v.titolo)}">
      <img src="../img/${v.cop}" alt="" width="${g.breve ? 360 : 640}" height="${g.breve ? 640 : 360}">
      <span class="play"><span>${svgPlay}</span></span>
    </button>
    <p class="nota-video">Il video si carica da YouTube solo quando premi play.<span data-uscita="${v.data}"> Disponibile dal ${dataIt(v.data)}.</span></p>
  </div>`;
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
<section><div class="wrap guida${g.breve ? ' breve' : ''}">
  <article>
    ${g.breve ? '' : player}
    ${g.corpo}
    <div class="box attenzione" style="margin-top:30px"><p><strong>Importante.</strong> ${esc(avviso)}</p></div>
    <nav class="altre" aria-label="Altre guide"><h2>Le guide complete</h2><div class="griglia lunghi">${video.filter((x) => x.guida && x.tipo === 'lungo' && x.id !== g.video).map((x) => scheda(x, '../')).join('\n')}</div></nav>
  </article>
  <aside>
    ${g.breve ? player : ''}
    <div class="box"><h3>In breve</h3><ul>${g.inBreve.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    ${g.capitoli ? `<div class="box"><h3>Capitoli del video</h3><ol class="capitoli">${g.capitoli.map(([tm, l]) => `<li><time>${tm}</time><span>${esc(l)}</span></li>`).join('')}</ol></div>` : ''}
    ${(() => { const dq = articoli.filter((q) => (q.correlati || []).includes(g.id)); return dq.length ? `<div class="box"><h3>Domande collegate</h3><ul>${dq.map((q) => `<li><a href="../domande/${q.id}.html">${esc(q.titolo)}</a></li>`).join('')}</ul></div>` : ''; })()}
    ${altri.length ? `<div class="box"><h3>Sullo stesso tema</h3><ul>${altri.map((x) => `<li><a href="${x.guida ? x.guida + '.html' : ytUrl(x)}"${x.guida ? '' : ' rel="noopener"'}>${esc(x.titolo)}</a></li>`).join('')}</ul></div>` : ''}
  </aside>
</div></section>`,
  })];
});

// ---------- domande (articoli) ----------
const nomePagina = (id) => guide.find((g) => g.id === id)?.titolo || id;
const pagineDomande = articoli.map((a) => {
  const t = temi.find((x) => x.id === a.tema);
  const url = SITO + 'domande/' + a.id + '.html';
  const jsonld = '<script type="application/ld+json">' + JSON.stringify([
    { '@context': 'https://schema.org', '@type': 'Article', headline: a.titolo, description: a.meta, inLanguage: 'it', mainEntityOfPage: url, image: SITO + 'img/og.jpg', dateModified: new Date().toISOString().slice(0, 10), author: { '@type': 'Organization', name: 'Captain Volt', url: SITO }, publisher: { '@type': 'Organization', name: 'Captain Volt', logo: { '@type': 'ImageObject', url: SITO + 'img/logo.webp' } } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: a.faq.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITO },
      { '@type': 'ListItem', position: 2, name: 'Domande', item: SITO + 'domande.html' },
      { '@type': 'ListItem', position: 3, name: a.titolo, item: url } ] },
  ]) + '</script>';
  const coll = (a.collegate || []).map((id) => articoli.find((x) => x.id === id)).filter(Boolean);
  return ['domande/' + a.id + '.html', pagina({
    r: '../', percorso: 'domande/' + a.id + '.html', attivo: 'domande',
    titolo: a.titolo + ' — Captain Volt', descr: a.meta, jsonld,
    corpo: `
<div class="intesta"><div class="wrap">
  <p class="briciole"><a href="../index.html">Home</a> / <a href="../domande.html">Domande</a> / <a href="../temi/${t.id}.html">${esc(t.titolo)}</a></p>
  <h1>${esc(a.titolo)}</h1>
</div></div>
<section><div class="wrap guida">
  <article>
    <div class="risposta"><p class="etich-risposta">In breve</p><p>${esc(a.risposta)}</p></div>
    ${a.corpo}
    <h2>Domande frequenti</h2>
    <div class="faq">${a.faq.map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join('')}</div>
    <div class="box attenzione" style="margin-top:30px"><p><strong>Importante.</strong> ${esc(avviso)}</p></div>
  </article>
  <aside>
    ${a.correlati?.length ? `<div class="box"><h3>Approfondisci</h3><ul>${a.correlati.map((id) => `<li><a href="../guide/${id}.html">${esc(nomePagina(id))}</a></li>`).join('')}</ul></div>` : ''}
    ${coll.length ? `<div class="box"><h3>Domande collegate</h3><ul>${coll.map((x) => `<li><a href="${x.id}.html">${esc(x.titolo)}</a></li>`).join('')}</ul></div>` : ''}
    <div class="box"><h3>Guarda i video</h3><p style="margin:0 0 12px">Spiegazioni brevi e senza paroloni, ogni settimana.</p><a class="btn yt" href="${social.youtube}" rel="noopener">${svgYt}YouTube</a></div>
  </aside>
</div></section>`,
  })];
});
const pDomande = pagina({
  r: '', percorso: 'domande.html', attivo: 'domande',
  titolo: 'Domande frequenti sull’impianto elettrico di casa — Captain Volt',
  descr: 'Perché salta la corrente, cosa accendere con 3 kW, presa annerita, salvavita che scatta, consumi degli elettrodomestici e fotovoltaico: risposte chiare da un elettricista.',
  jsonld: '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Domande frequenti', inLanguage: 'it', hasPart: articoli.map((a) => ({ '@type': 'Article', headline: a.titolo, url: SITO + 'domande/' + a.id + '.html' })) }) + '</script>',
  corpo: `
<div class="intesta"><div class="wrap">
  <p class="briciole"><a href="index.html">Home</a></p>
  <h1>Domande frequenti</h1>
  <p>Le domande che ci fate più spesso, con una risposta diretta in apertura e tutto quello che serve per capire. Cosa puoi fare in sicurezza, cosa non fare e quando chiamare un elettricista.</p>
</div></div>
<section><div class="wrap">
${temi.map((t) => { const at = articoli.filter((a) => a.tema === t.id); return at.length ? `<div class="sez-titolo" style="margin-top:20px"><h2>${esc(t.titolo)}</h2></div><ul class="elenco-domande">${at.map((a) => `<li><a href="domande/${a.id}.html"><strong>${esc(a.titolo)}</strong><span>${esc(a.meta)}</span></a></li>`).join('')}</ul>` : ''; }).join('\n')}
</div></section>`,
});

// ---------- glossario ----------
const nomeGuida = (id) => guide.find((g) => g.id === id)?.titolo || '';
const pGloss = pagina({
  r: '', percorso: 'glossario.html', attivo: 'glossario',
  titolo: 'Glossario dell’impianto elettrico di casa — Captain Volt',
  descr: 'Ampere, watt, kWh, magnetotermico, differenziale, potere di interruzione, autoconsumo: le parole dell’impianto elettrico e della bolletta spiegate semplici.',
  jsonld: `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: 'Glossario Captain Volt', inLanguage: 'it', hasDefinedTerm: glossario.map((x) => ({ '@type': 'DefinedTerm', name: x.t, description: x.d })) })}</script>`,
  corpo: `
<div class="intesta"><div class="wrap">
  <p class="briciole"><a href="index.html">Home</a></p>
  <h1>Glossario</h1>
  <p>Le parole che trovi sul quadro, sulle etichette e in bolletta, spiegate in una riga. Per ognuna c’è la guida dove approfondire.</p>
</div></div>
<section><div class="wrap">
  <dl class="glossario">
${[...glossario].sort((p, q) => p.t.localeCompare(q.t, 'it')).map((x) => `    <div id="${x.t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}"><dt>${esc(x.t)}</dt><dd>${esc(x.d)}${x.guida ? ` <a href="guide/${x.guida}.html" aria-label="Approfondisci: ${esc(nomeGuida(x.guida))}">Approfondisci →</a>` : ''}${x.art ? ` <a href="domande/${x.art}.html">${esc(articoli.find((y) => y.id === x.art).titolo)} →</a>` : ''}</dd></div>`).join('\n')}
  </dl>
</div></section>`,
});


// ---------- accademia ----------
const minutiTot = lezioni.reduce((a, l) => a + l.minuti, 0);
const scriptAccademia = `<script>
(function () {
  var K = 'cv-accademia';
  function leggi() { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } }
  function scrivi(o) { try { localStorage.setItem(K, JSON.stringify(o)); } catch (e) {} }
  var fatte = leggi();
  function aggiorna() {
    var n = 0, tot = document.querySelectorAll('[data-lezione-stato]').length;
    document.querySelectorAll('[data-lezione-stato]').forEach(function (el) {
      var ok = !!fatte[el.dataset.lezioneStato]; if (ok) n++;
      el.classList.toggle('fatta', ok);
      var t = el.querySelector('.stato'); if (t) t.textContent = ok ? 'Completata' : '';
    });
    document.querySelectorAll('[data-progresso]').forEach(function (el) {
      el.querySelector('.barra span').style.width = (tot ? n / tot * 100 : 0) + '%';
      el.querySelector('.conto').textContent = n + ' di ' + tot + ' lezioni completate';
    });
    var fine = document.getElementById('fine-corso'); if (fine) fine.hidden = !(tot && n === tot);
  }
  var quiz = document.querySelector('form.quiz');
  if (quiz) quiz.addEventListener('submit', function (e) {
    e.preventDefault();
    var giuste = 0, domande = quiz.querySelectorAll('fieldset');
    domande.forEach(function (f) {
      var scelta = f.querySelector('input:checked'), fb = f.querySelector('.esito');
      var ok = scelta && scelta.value === f.dataset.g;
      if (ok) giuste++;
      f.classList.remove('giusta', 'sbagliata'); f.classList.add(ok ? 'giusta' : 'sbagliata');
      fb.hidden = false;
      fb.querySelector('strong').textContent = !scelta ? 'Scegli una risposta. ' : ok ? 'Giusto. ' : 'Non proprio. ';
    });
    var r = quiz.querySelector('.risultato');
    r.hidden = false;
    if (giuste === domande.length) {
      fatte[quiz.dataset.lezione] = true; scrivi(fatte); aggiorna();
      r.className = 'risultato ok'; r.innerHTML = '<strong>' + giuste + ' su ' + domande.length + ': lezione completata.</strong> ' + (quiz.dataset.prossima ? 'Puoi passare alla prossima.' : 'Hai finito il corso base!');
    } else {
      r.className = 'risultato'; r.innerHTML = '<strong>' + giuste + ' su ' + domande.length + '.</strong> Rileggi le spiegazioni e riprova: la lezione si completa con tutte le risposte giuste.';
    }
    r.focus();
  });
  var az = document.getElementById('azzera');
  if (az) az.addEventListener('click', function () { fatte = {}; scrivi(fatte); aggiorna(); });
  aggiorna();
})();
</script>`;

const elencoLezioni = (r, attuale) => `<ol class="lezioni">${lezioni.map((l, i) => `<li data-lezione-stato="${l.id}"${l.id === attuale ? ' class="attuale"' : ''}><a href="${r}accademia/${l.id}.html"${l.id === attuale ? ' aria-current="page"' : ''}><span class="n">${i + 1}</span><span class="t"><strong>${esc(l.titolo)}</strong>${attuale ? '' : `<span>${esc(l.breve)}</span>`}</span><span class="stato"></span></a></li>`).join('')}</ol>`;
const progresso = '<div class="progresso" data-progresso><div class="barra"><span></span></div><p class="conto"></p></div>';

const pAccademia = pagina({
  r: '', percorso: 'accademia.html', attivo: 'accademia',
  titolo: 'Accademia Captain Volt — corso gratuito sull’impianto elettrico di casa',
  descr: 'Corso base gratuito in ' + lezioni.length + ' lezioni: volt, ampere, watt e kWh, quadro elettrico, salvavita, prese e multiprese, sicurezza e fotovoltaico. Con quiz, senza iscrizione.',
  jsonld: `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Course', name: corso.titolo, description: corso.intro, inLanguage: 'it', isAccessibleForFree: true, provider: { '@type': 'Organization', name: 'Captain Volt', sameAs: SITO }, hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT' + minutiTot + 'M' }, offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR', category: 'Free' } })}</script>`,
  corpo: `
<div class="intesta"><div class="wrap">
  <p class="briciole"><a href="index.html">Home</a></p>
  <h1>Accademia Captain Volt</h1>
  <p>Impara a conoscere l’impianto di casa, gratis e al tuo ritmo. ${esc(corso.intro)}</p>
</div></div>
<section><div class="wrap guida accademia">
  <article>
    <div class="sez-titolo"><div><h2>${esc(corso.titolo)}</h2><p class="sottotitolo">${lezioni.length} lezioni · circa ${minutiTot} minuti di lettura, più i video facoltativi</p></div></div>
    ${progresso}
    ${elencoLezioni('', null)}
    <div class="box fine" id="fine-corso" hidden><h3>Hai completato il corso base</h3><p>Ora sai leggere il quadro, la bolletta e i segnali di pericolo. Per approfondire, i video escono ogni giorno alle 18:00 su YouTube e TikTok.</p></div>
    <p style="margin-top:22px"><a class="btn yt" href="accademia/${lezioni[0].id}.html">Inizia dalla lezione 1</a></p>
  </article>
  <aside>
    <div class="box"><h3>Come funziona</h3><ul>
      <li>Leggi la lezione: bastano pochi minuti.</li>
      <li>Se vuoi, guarda i video collegati.</li>
      <li>Rispondi al quiz: con tutte le risposte giuste la lezione è completata.</li>
    </ul></div>
    <div class="box"><h3>Gratis, senza iscrizione</h3><p style="margin:0;font-size:.92rem">Non serve un account. Le lezioni completate restano salvate solo nel tuo browser, su questo dispositivo: non le inviamo a nessuno. <button type="button" class="link" id="azzera">Azzera i progressi</button></p></div>
    <div class="box attenzione"><p><strong>Da sapere.</strong> Il corso serve a capire, non ad abilitare: non sostituisce una formazione professionale e non ti autorizza a lavorare sugli impianti. ${esc(avviso)}</p></div>
  </aside>
</div></section>
${scriptAccademia}`,
});

const pagineLezioni = lezioni.map((l, i) => {
  const prima = lezioni[i - 1], dopo = lezioni[i + 1];
  const appr = l.approfondisci.map((id) => guide.find((g) => g.id === id)).filter(Boolean);
  const quiz = `<form class="quiz" data-lezione="${l.id}"${dopo ? ' data-prossima="1"' : ''} novalidate>
    <h2>Verifica: ${l.quiz.length} domande</h2>
${l.quiz.map((q, k) => `    <fieldset data-g="${q.g}">
      <legend><span class="n">${k + 1}</span>${esc(q.d)}</legend>
${q.o.map((o, j) => `      <label><input type="radio" name="q${k}" value="${j}"> <span>${esc(o)}</span></label>`).join('\n')}
      <p class="esito" hidden><strong></strong>${esc(q.s)}</p>
    </fieldset>`).join('\n')}
    <button class="btn yt" type="submit">Controlla le risposte</button>
    <p class="risultato" tabindex="-1" role="status" hidden></p>
  </form>`;
  return [`accademia/${l.id}.html`, pagina({
    r: '../', percorso: `accademia/${l.id}.html`, attivo: 'accademia',
    titolo: `Lezione ${i + 1}: ${l.titolo} — Accademia Captain Volt`,
    descr: `Lezione ${i + 1} del corso gratuito Captain Volt. ${l.breve}`,
    corpo: `
<div class="intesta"><div class="wrap">
  <p class="briciole"><a href="../index.html">Home</a> / <a href="../accademia.html">Accademia</a></p>
  <h1>${esc(l.titolo)}</h1>
  <p>Lezione ${i + 1} di ${lezioni.length} · circa ${l.minuti} minuti · ${esc(l.breve)}</p>
</div></div>
<section><div class="wrap guida accademia">
  <article>
    <div class="box obiettivi"><h3>In questa lezione</h3><ul>${l.obiettivi.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></div>
    ${l.corpo}
    ${appr.length ? `<div class="box" style="margin-top:26px"><h3>Approfondisci con i video</h3><ul>${appr.map((g) => `<li><a href="../guide/${g.id}.html">${esc(g.titolo)}</a></li>`).join('')}</ul></div>` : ''}
    ${quiz}
    <nav class="sfoglia" aria-label="Lezioni">
      ${prima ? `<a href="${prima.id}.html"><span>← Lezione ${i}</span>${esc(prima.titolo)}</a>` : '<a href="../accademia.html"><span>←</span>Tutte le lezioni</a>'}
      ${dopo ? `<a class="dopo" href="${dopo.id}.html"><span>Lezione ${i + 2} →</span>${esc(dopo.titolo)}</a>` : '<a class="dopo" href="../accademia.html"><span>Fine →</span>Torna all’Accademia</a>'}
    </nav>
  </article>
  <aside>
    <div class="box"><h3>Il corso</h3>${progresso}${elencoLezioni('../', l.id)}</div>
    <div class="box attenzione"><p><strong>Importante.</strong> ${esc(avviso)}</p></div>
  </aside>
</div></section>
${scriptAccademia}`,
  })];
});

// ---------- 404, sitemap, robots ----------
const p404 = pagina({
  r: '/captainvolt/', percorso: '404.html', titolo: 'Pagina non trovata — Captain Volt', descr: 'Pagina non trovata.',
  corpo: `<div class="intesta"><div class="wrap"><h1>Questa pagina è saltata</h1><p>Come un salvavita: niente panico. <a style="color:var(--giallo)" href="/captainvolt/">Torna alla home</a>.</p></div></div>`,
});

const tutte = [['index.html', home], ['accademia.html', pAccademia], ...pagineLezioni, ['glossario.html', pGloss], ['domande.html', pDomande], ...pagineDomande, ...pagineTemi, ...pagineGuide, ['404.html', p404]];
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
