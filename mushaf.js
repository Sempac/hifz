'use strict';

// ---------- Mushaf de Médine paginé (Hafs, 604 pages, 15 lignes) ----------
// Mise en page identique au livre : chaque mot est dessiné avec la police de sa page
// (polices du Complexe du Roi Fahd, édition actuelle) et placé sur sa ligne.
// Les pages se tournent comme un livre arabe : glisser de gauche à droite = page suivante.

const MUSHAF_FONT = (n) => `https://static.qurancdn.com/fonts/quran/hafs/v2/woff2/p${n}.woff2`;
// Même police avec les couleurs du tajwid (édition v4 de Quran.com : mêmes codes de mots que la v2,
// couleurs dans la police, format COLR lu par Chrome et Safari). Seulement en Lire / Écouter : en
// Hifz, les mots cachés et les couleurs juste/faux demandent une police d'une seule couleur.
const MUSHAF_FONT_TAJWEED = (n) => `https://verses.quran.com/fonts/quran/hafs/v4/colrv1/woff2/p${n}.woff2`;
const BASMALA = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';

const mushaf = {
  data: new Map(),   // page → { w: [[ligne, glyphe, sourate, verset, position (0 = fin de verset)]], h: [[ligne, 'S', sourate] | [ligne, 'B']] }
  fonts: new Map(),  // page → promesse de chargement de la police
  flip: null,        // livre (bibliothèque page-flip)
  pages: [],         // numéros des pages du livre, dans l'ordre de lecture
  onFlip: null,      // appelé avec le numéro de la page affichée
  tajweed: false,    // livre ouvert avec la police en couleurs du tajwid
  spread: false,     // tablette en paysage : deux pages côte à côte (impaire à droite, paire à gauche)
};
const mushafFamily = (n) => (mushaf.tajweed ? `qpct${n}` : `qpc${n}`);

const mushafPageData = (n) => {
  if (!mushaf.data.has(n)) mushaf.data.set(n, fetch(`data/pages/${pad3(n)}.json`).then((r) => r.json()));
  return mushaf.data.get(n);
};

// La police contient-elle vraiment le dessin des mots de la page ? (Safari accepte parfois le fichier
// COLR v1 sans pouvoir s'en servir : les mots deviennent alors des signes de remplacement.)
async function mushafFontDraws(family, n) {
  try {
    const ch = (await mushafPageData(n)).w[0][1];
    const c = document.createElement('canvas').getContext('2d');
    c.font = `40px ${family}, monospace`;
    const withFont = c.measureText(ch).width;
    c.font = '40px monospace';
    return withFont !== c.measureText(ch).width;
  } catch { return true; }
}

const mushafFont = (n) => {
  const family = mushafFamily(n);
  if (!mushaf.fonts.has(family)) {
    const f = new FontFace(family, `url(${mushaf.tajweed ? MUSHAF_FONT_TAJWEED(n) : MUSHAF_FONT(n)})`);
    mushaf.fonts.set(family, f.load().then(async (ff) => {
      document.fonts.add(ff);
      if (mushaf.tajweed && !(await mushafFontDraws(family, n))) { document.fonts.delete(ff); throw new Error('police en couleurs inutilisable'); }
    }).catch(() => {
      // police en couleurs illisible (ex. Safari) : on met la police simple sous le même nom
      if (!mushaf.tajweed) return;
      const g = new FontFace(family, `url(${MUSHAF_FONT(n)})`);
      return g.load().then((ff) => { document.fonts.add(ff); }).catch(() => { mushaf.fonts.delete(family); });
    }));
  }
  return mushaf.fonts.get(family);
};

// Précharge (données + police) les pages voisines d'une page, sans gêner l'affichage : le livre
// s'ouvre sur une petite fenêtre, et tourner jusqu'aux pages d'à côté est ensuite immédiat
let mushafPrefetchGen = 0;
async function mushafPrefetch(center, radius = 14) {
  const gen = ++mushafPrefetchGen;
  const order = [];
  for (let d = 1; d <= radius; d++) order.push(center + d, center - d);
  for (const n of order) {
    if (gen !== mushafPrefetchGen) return; // un autre livre s'est ouvert
    if (n < 1 || n > 604) continue;
    await new Promise((r) => setTimeout(r, 150));
    try { await Promise.all([mushafPageData(n), mushafFont(n)]); } catch { /* hors ligne : tant pis */ }
  }
}

// Cartouche de marge au début d'un verset : début de hizb (avec le juz quand il commence),
// ¼, ½ ou ¾ de hizb ; null sinon. Renvoie les lignes du cartouche.
function hizbMark(s, a) {
  const q = QURAN[s - 1].q[a - 1];
  const prev = a > 1 ? QURAN[s - 1].q[a - 2] : s > 1 ? QURAN[s - 2].q.at(-1) : 0;
  if (q === prev) return null;
  const part = (q - 1) % 4, hizb = Math.ceil(q / 4);
  if (part === 0) return hizb % 2 ? [`الجزء ${arNum((hizb + 1) / 2)}`, `الحزب ${arNum(hizb)}`] : [`الحزب ${arNum(hizb)}`];
  return [['', 'ربع', 'نصف', '٣/٤'][part], `الحزب ${arNum(hizb)}`];
}

// Construit l'élément d'une page. inSel(s, a) : le verset fait-il partie de la sélection ?
function buildMushafPage(n, data, inSel) {
  const page = document.createElement('div');
  // Fatiha et début de Baqara : grand cadre orné ; pages impaires à droite (reliure à leur gauche), paires à gauche
  page.className = 'mpage' + (n <= 2 ? ' opening' : '') + (n % 2 ? ' pright' : ' pleft');
  page.dataset.page = n;
  // la bibliothèque impose son propre affichage à la page : la mise en page est dans un conteneur intérieur
  const inner = document.createElement('div');
  inner.className = 'minner';
  page.appendChild(inner);
  const body = document.createElement('div');
  body.className = 'mbody' + (n <= 2 ? ' first' : '') + (mushaf.tajweed ? ' tj' : '');
  const lines = n <= 2 ? 8 : 15;
  const byLine = {};
  for (const w of data.w) (byLine[w[0]] ||= []).push(w);
  const extra = Object.fromEntries(data.h.map((h) => [h[0], h]));
  for (let l = 1; l <= lines; l++) {
    const row = document.createElement('div');
    const h = extra[l];
    if (h && h[1] === 'S') {
      row.className = 'mline head';
      row.innerHTML = `<span class="sband"><span>سورة ${QURAN[h[2] - 1].name}</span></span>`;
    } else if (h && h[1] === 'B') {
      row.className = 'mline basm';
      row.textContent = BASMALA;
    } else {
      row.className = 'mline words';
      for (const [, glyph, s, a, pos] of byLine[l] || []) {
        const span = document.createElement('span');
        span.className = 'mw' + (pos ? '' : ' end') + (inSel(s, a) ? '' : ' out');
        span.style.fontFamily = mushafFamily(n);
        span.textContent = glyph;
        span.dataset.k = `${s}:${a}`;
        if (pos) span.dataset.w = `${s}:${a}:${pos}`;
        if (pos === 1) {
          const mark = hizbMark(s, a);
          if (mark) {
            const m = document.createElement('span');
            m.className = 'hmark';
            m.innerHTML = mark.flatMap((t) => t.split(' ')).map((t) => `<span>${t}</span>`).join(''); // un mot par ligne : cartouche étroit
            row.appendChild(m);
            // le premier glyphe du mot est le ۞ (« glyphe espace mot ») : agrandi à part (08/11/2026)
            const sp = glyph.indexOf(' ');
            if (sp > 0) span.innerHTML = `<span class="hstar">${glyph.slice(0, sp)}</span>${glyph.slice(sp)}`;
          }
        }
        row.appendChild(span);
      }
    }
    body.appendChild(row);
  }
  inner.appendChild(body); // le numéro de page est dans le cadre, sous la page
  return page;
}

// Taille de l'écriture : la ligne la plus longue occupe toute la largeur, et les 15 lignes
// tiennent dans la hauteur. Les lignes courtes (fin de sourate) sont centrées.
function fitMushafPage(page) {
  const body = page.querySelector('.mbody');
  const rows = [...body.querySelectorAll('.mline.words')];
  if (!rows.length) return;
  body.style.fontSize = '100px';
  body.classList.add('measuring');
  const widths = rows.map((r) => r.scrollWidth);
  body.classList.remove('measuring');
  const maxW = Math.max(...widths);
  // zone de texte réelle (sans les marges intérieures de la page)
  const cs = getComputedStyle(body);
  const availW = body.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const availH = body.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  const size = Math.min((100 * availW) / maxW, availH / (15 * 1.6)) * 0.98;
  body.style.fontSize = size.toFixed(2) + 'px';
  rows.forEach((r, i) => r.classList.toggle('short', (widths[i] * size) / 100 < availW * 0.85));
  page.dataset.slack = Math.max(0, availW - (maxW * size) / 100); // largeur restée vide (écran en paysage)
  // hauteur de page avec laquelle les lignes rempliraient toute la largeur
  return page.clientHeight - availH + 15 * 1.6 * ((100 * availW) / maxW);
}

// Ouvre le livre dans le conteneur host, sur les pages first … last.
// fitHeight(besoin) : facultatif, reçoit la hauteur de page qui remplirait la largeur, ajuste la
// mise en page autour et renvoie la nouvelle hauteur du conteneur (Réciter coupé en deux).
// Tablette (petit côté de l'écran ≥ 600 px) tournée en paysage : double page ; téléphone : une page pleine largeur
const isTablet = () => Math.min(screen.width, screen.height) >= 600;
async function openMushaf(host, first, last, inSel, startPage, fitHeight, opts = {}) {
  closeMushaf();
  mushaf.spread = !!opts.wide && isTablet() && innerWidth > innerHeight;
  const phoneWide = !!opts.wide && !opts.tabletOnly && !isTablet() && innerWidth > innerHeight;
  host.closest('.view')?.classList.toggle('spread', mushaf.spread); // en-tête et pied passent par-dessus la page : double page au maximum
  host.classList.toggle('scrollpage', phoneWide);
  if (phoneWide) fitHeight = (need) => Math.ceil(need); // la page prend toute la largeur, on la fait défiler en hauteur
  if (mushaf.spread) { // paires complètes : première page impaire (à droite), dernière paire (à gauche)
    if (first % 2 === 0) first--;
    if (last % 2 === 1 && last < 604) last++;
  }
  mushaf.pages = [];
  for (let n = first; n <= last; n++) mushaf.pages.push(n);
  const datas = await Promise.all(mushaf.pages.map(mushafPageData));
  await Promise.all(mushaf.pages.map(mushafFont));
  host.innerHTML = '';
  const book = document.createElement('div');
  book.className = 'mbook';
  host.appendChild(book);
  let W = mushaf.spread ? Math.floor(host.clientWidth / 2) : host.clientWidth;
  let H = host.clientHeight;
  const els = mushaf.pages.map((n, i) => buildMushafPage(n, datas[i], inSel));
  // la bibliothèque tourne les pages comme un livre latin : on inverse l'ordre pour qu'un
  // glissement de gauche à droite mène à la page suivante (livre arabe)
  const reversed = els.slice().reverse();
  reversed.forEach((el) => { el.style.width = W + 'px'; el.style.height = H + 'px'; book.appendChild(el); });
  const need = Math.max(0, ...els.map(fitMushafPage).filter(Boolean));
  if (fitHeight && need) {
    H = fitHeight(Math.ceil(need));
    els.forEach((el) => { el.style.height = H + 'px'; });
    els.forEach(fitMushafPage);
  }
  // écran plus large que haut (iPad en paysage) : l'écriture est limitée par la hauteur ; la page
  // prend la largeur du texte, centrée, au lieu d'un cadre étiré avec le texte au milieu
  const slack = Math.min(...els.map((el) => +el.dataset.slack || 0));
  if (!phoneWide && slack > 40 && innerWidth > innerHeight) {
    W = Math.round(W - slack);
    els.forEach((el) => { el.style.width = W + 'px'; });
    els.forEach(fitMushafPage);
    book.style.marginLeft = Math.floor((host.clientWidth - (mushaf.spread ? 2 * W : W)) / 2) + 'px';
  }
  const idx = (n) => {
    const i = mushaf.pages.length - 1 - mushaf.pages.indexOf(n);
    return mushaf.spread ? i - (i % 2) : i; // double page : index de la page de gauche
  };
  mushaf.flip = new St.PageFlip(book, {
    width: W, height: H, size: 'fixed', usePortrait: !mushaf.spread, showCover: false,
    drawShadow: true, maxShadowOpacity: 0.35, flippingTime: 350,
    mobileScrollSupport: false, swipeDistance: 25, clickEventForward: true,
    disableFlipByClick: true, showPageCorners: false,
    // glissement géré par nous (v91) : celui de la bibliothèque ne tournait la page que pour un geste
    // de moins de 250 ms, sinon il fallait tirer la page jusqu'au milieu en appuyant
    useMouseEvents: false,
    startPage: idx(startPage && mushaf.pages.includes(startPage) ? startPage : first),
  });
  mushaf.flip.loadFromHTML(reversed);
  mushaf.flip.on('flip', (e) => { host.scrollTop = 0; updateMushafNav(); if (mushaf.onFlip) mushaf.onFlip(pageAtIndex(e.data)); });
  addMushafNav(host, book);
  setMushafBold(host);
  mushafPrefetch(mushaf.pages.includes(startPage) ? startPage : first);
}

// Page suivante (+1) ou précédente (−1) dans l'ordre de lecture
function mushafStep(d) {
  if (!mushaf.flip || mushaf.flip.getState?.() === 'flipping') return;
  mushafGoto(mushafCurrentPage() + (mushaf.spread ? 2 : 1) * d);
}

// Glissement du doigt (n'importe quelle vitesse, dès 25 px à l’horizontale, dès le mouvement) et deux flèches en bas :
// de gauche à droite ou flèche de gauche = page suivante (livre arabe), l'inverse = page précédente
// Trait épaissi de la police en couleurs (14/11/2026) : un contour CSS n'agit pas sur une police en
// couleurs, on grossit donc le dessin avec le filtre #mbold ; rayon ≈ 1,4 % de la taille des lettres,
// arrondi au pixel de l'écran (au moins 1)
function setMushafBold(host) {
  const w = host.querySelector('.mw'), f = document.querySelector('#mbold feMorphology');
  if (!w || !f) return;
  const dpr = window.devicePixelRatio || 1;
  f.setAttribute('radius', Math.max(1, Math.round(parseFloat(getComputedStyle(w).fontSize) * dpr * 0.014)) / dpr);
}

function addMushafNav(host, book) {
  let t0 = null;
  book.addEventListener('touchstart', (e) => { t0 = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
  // la page tourne dès que le doigt a glissé de 25 px (sans attendre qu'il se lève) ; un seul tour par geste
  book.addEventListener('touchmove', (e) => {
    if (!t0 || t0.done) return;
    const dx = e.touches[0].clientX - t0.x, dy = e.touches[0].clientY - t0.y;
    if (Math.abs(dx) >= 25 && Math.abs(dx) > 1.5 * Math.abs(dy)) { t0.done = true; mushafStep(dx > 0 ? 1 : -1); }
  }, { passive: true });
  book.addEventListener('touchend', () => { t0 = null; }, { passive: true });
  if (mushaf.pages.length < 2) return;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const nav = document.createElement('div');
  nav.className = 'mnav';
  nav.innerHTML = '<button type="button" class="mnav-next" aria-label="Page suivante"><svg viewBox="0 0 24 72" aria-hidden="true"><path d="M17 4L5 36l12 32"/></svg></button>'
    + '<button type="button" class="mnav-prev" aria-label="Page précédente"><svg viewBox="0 0 24 72" aria-hidden="true"><path d="M7 4l12 32L7 68"/></svg></button>';
  nav.querySelector('.mnav-next').addEventListener('click', (e) => { e.stopPropagation(); mushafStep(1); });
  nav.querySelector('.mnav-prev').addEventListener('click', (e) => { e.stopPropagation(); mushafStep(-1); });
  host.appendChild(nav);
  updateMushafNav();
}

function updateMushafNav() {
  const cur = mushafCurrentPage();
  const k = mushaf.spread ? 2 : 1;
  document.querySelectorAll('.mnav-next').forEach((b) => { b.disabled = cur + k > mushaf.pages.at(-1); });
  document.querySelectorAll('.mnav-prev').forEach((b) => { b.disabled = cur - k < mushaf.pages[0]; });
}

function closeMushaf() {
  if (mushaf.flip) { try { mushaf.flip.destroy(); } catch { /* déjà détruit */ } }
  mushaf.flip = null;
  document.querySelectorAll('.view.spread').forEach((v) => v.classList.remove('spread'));
}

// Page du livre à l'index i de la bibliothèque (ordre inversé) ; en double page, la page impaire (à droite) du couple
const pageAtIndex = (i) => mushaf.pages[mushaf.pages.length - 1 - (mushaf.spread ? i - (i % 2) + 1 : i)];
// La page p est-elle à l'écran ? (en double page, p et sa voisine du couple)
const mushafShows = (p) => p === mushafCurrentPage() || (mushaf.spread && p === mushafCurrentPage() + 1);
const mushafCurrentPage = () => (mushaf.flip ? pageAtIndex(mushaf.flip.getCurrentPageIndex()) : 0);

// Tourne jusqu'à la page n (avec l'animation si elle est voisine)
function mushafGoto(n) {
  if (mushaf.spread && n % 2 === 0) n--; // la page paire est à gauche du couple
  if (!mushaf.flip || !mushaf.pages.includes(n) || n === mushafCurrentPage()) return;
  const cur = mushafCurrentPage();
  if (mushaf.spread) {
    if (n === cur + 2) mushaf.flip.flipPrev('bottom');
    else if (n === cur - 2) mushaf.flip.flipNext('bottom');
    else mushaf.flip.turnToPage(mushaf.pages.length - 2 - mushaf.pages.indexOf(n));
    return;
  }
  // ordre inversé : la page suivante (lecture) est la page précédente pour la bibliothèque.
  // Son flipPrev vise x = 10 sans tenir compte du décalage de la page en mode portrait
  // (bug de la bibliothèque) : on vise le coin de la page nous-mêmes.
  if (n === cur + 1) {
    const r = mushaf.flip.getRender().getRect();
    mushaf.flip.getFlipController().flip({ x: r.left + 10, y: r.height - 2 });
  } else if (n === cur - 1) mushaf.flip.flipNext('bottom');
  else mushaf.flip.turnToPage(mushaf.pages.length - 1 - mushaf.pages.indexOf(n));
}

// Page d'un mot ou d'un verset affiché dans le livre
function mushafPageOf(selector) {
  const el = document.querySelector(`.mbook ${selector}`);
  return el ? Number(el.closest('.mpage').dataset.page) : 0;
}
