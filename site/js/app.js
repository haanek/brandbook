{
const V = window.VEC, T = window.T, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lang = 'en'; // English by default; the frame stays right-to-left in both languages
try { if (localStorage.getItem('nil-text') === 'fa') lang = 'fa'; } catch {}
const t = o => o[lang];
let uid = 0;

/* ---------- logo artwork, paths exactly as in NIL Logo Kit ---------- */
const FA = '<path d="M926.93,465.28h-95.88c-39.83,0-77.68-17.21-103.88-47.21l-40.06-45.91c-17.21-19.7-42.08-31-68.22-31h-127.43v-47.33h127.43c39.83,0,77.68,17.21,103.88,47.21l40.06,45.91c17.21,19.7,42.08,31,68.22,31h95.88v47.33Z"/><path d="M324.2,465.28h-102.14v-47.33h102.14c40.03,0,72.6-32.57,72.6-72.6v-123.37h47.33v123.37c0,66.13-53.8,119.93-119.93,119.93Z"/><rect x="491.46" y="417.95" width="146.88" height="47.33"/><rect x="879.6" y="293.83" width="47.33" height="68"/>';
const EN = '<path d="M926.93,465.19h-102.06c-66.08,0-119.85-53.76-119.85-119.85v-123.28h47.3v123.28c0,40,32.55,72.55,72.55,72.55h102.06v47.3Z"/><rect x="602.03" y="222.07" width="47.3" height="243.13"/><path d="M499.03,222.07v124.03h-11.35c-26.13,0-50.98-11.29-68.18-30.99l-40.05-45.86c-26.16-29.98-63.99-47.18-103.79-47.18h-53.61v243.13h47.3v-195.83h6.31c26.14,0,50.98,11.29,68.16,30.99l40.05,45.87c26.17,29.98,64,47.18,103.8,47.18h11.35v71.8h47.3v-243.13h-47.3Z"/>';
const BI = '<path d="M824.77,718.73h-87.27c-56.5,0-102.48-45.97-102.48-102.48v-105.41h40.44v105.41c0,34.21,27.83,62.03,62.03,62.03h87.27v40.44Z"/><rect x="546.96" y="510.84" width="40.44" height="207.89"/><path d="M458.89,510.84v106.05h-9.71c-22.34,0-43.59-9.66-58.29-26.49l-34.24-39.22c-22.37-25.64-54.71-40.34-88.75-40.34h-45.84v207.89h40.44v-167.45h5.39c22.35,0,43.59,9.65,58.28,26.49l34.24,39.22c22.38,25.64,54.73,40.34,88.76,40.34h9.71v61.39h40.44v-207.89h-40.44Z"/><path d="M824.56,429.95h-81.93c-34.03,0-66.38-14.7-88.76-40.34l-34.23-39.23c-14.71-16.83-35.95-26.49-58.29-26.49h-108.89v-40.44h108.89c34.03,0,66.38,14.7,88.76,40.34l34.23,39.23c14.71,16.83,35.95,26.49,58.29,26.49h81.93v40.44Z"/><path d="M309.55,429.95h-87.27v-40.44h87.27c34.2,0,62.03-27.83,62.03-62.03v-105.41h40.44v105.41c0,56.5-45.97,102.48-102.48,102.48Z"/><rect x="452.47" y="389.51" width="125.5" height="40.44"/><rect x="784.12" y="283.46" width="40.44" height="58.1"/>';
const S1 = 'M471.19,467l57.61,66c31.18,35.73,76.29,56.23,123.72,56.23h124.74c9.05-28.14,14.05-58.09,14.05-89.23,0-160.89-130.43-291.31-291.31-291.31-129.74,0-239.56,84.87-277.26,202.08h124.74c47.42,0,92.53,20.5,123.72,56.23Z';
const S2 = 'M500,791.31c129.74,0,239.56-84.87,277.26-202.08h-124.74c-47.42,0-92.53-20.5-123.72-56.23l-57.61-66c-31.19-35.73-76.29-56.23-123.72-56.23h-124.74c-9.05,28.14-14.05,58.09-14.05,89.23,0,160.89,130.43,291.31,291.31,291.31Z';
const VB = { fa: '222.06 221.98 704.87 243.3', en: '222 222.07 704.93 243.13', bi: '222 222 602.8 496.8', sign: '208.69 208.69 582.62 582.62', lock: '190.2 190.2 1049.1 325.5' };
const sign = (col = '#95c83d', attr = `viewBox="${VB.sign}"`, label = 'نشان نیل') => { const a = 'g' + (++uid), b = 'g' + (++uid);
  return `<svg ${attr} class="signart" role="img" aria-label="${label}"><defs><linearGradient id="${a}" x1="222.74" x2="791.31" gradientUnits="userSpaceOnUse"><stop offset=".07" stop-color="${col}"/><stop offset=".93" stop-color="${col}" stop-opacity="0"/></linearGradient><linearGradient id="${b}" x1="208.69" x2="777.26" gradientUnits="userSpaceOnUse"><stop offset=".07" stop-color="${col}" stop-opacity="0"/><stop offset=".93" stop-color="${col}"/></linearGradient></defs><path class="h1" fill="url(#${a})" d="${S1}"/><path class="h2" fill="url(#${b})" d="${S2}"/></svg>`; };
const art = (inner, vb, attr = '') => `<svg viewBox="${vb}" fill="currentColor" ${attr}>${inner}</svg>`;
const logo = k => art({ fa: FA, en: EN, bi: BI }[k], VB[k], 'role="img" aria-label="NIL"');
// lock-up positions from NIL7.svg and NIL8.svg
const lockup = (k, col, cls = '') => `<svg viewBox="${VB.lock}" fill="currentColor" class="${cls}" role="img" aria-label="NIL">${art(k === 'fa' ? FA : EN, VB[k], 'x="190.24" y="248.98" width="602.28" height="207.9" preserveAspectRatio="none"')}${sign(col, `x="913.85" y="190.24" width="325.37" height="325.37" viewBox="${VB.sign}"`)}</svg>`;
const wave = '<svg viewBox="0 0 305 125" fill="currentColor" aria-hidden="true"><path transform="translate(-491.46 -293.83) scale(1)" d="M926.93,465.28h-95.88c-39.83,0-77.68-17.21-103.88-47.21l-40.06-45.91c-17.21-19.7-42.08-31-68.22-31h-127.43v-47.33h127.43c39.83,0,77.68,17.21,103.88,47.21l40.06,45.91c17.21,19.7,42.08,31,68.22,31h95.88v47.33Z"/></svg>'.replace('0 0 305 125', '0 0 435.5 171.5');

/* ---------- pieces ---------- */
// One entry per photo: img/photo/<name>.webp for the page, dl/photo/nil-photo-<name>.png to download, label in T.cap.ph
const PHOTOS = ['market', 'sport', 'cafe', 'travel'];
const photo = k => `<figure class="shot"><div class="stage ph"><img src="img/photo/${k}.webp" alt="${t(T.cap.ph[k])}" loading="lazy"></div></figure>`;
const stage = (inner, cls = '', cap = '') => `<figure><div class="stage ${cls}">${inner}</div>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
const img = (s, alt = '') => `<img src="${s}" alt="${alt}" loading="lazy">`;
const cmp = (vb, solid, lines) => `<div class="stage r cmp" data-cmp><div class="a"><svg viewBox="${vb}">${solid}</svg></div><div class="b"><svg viewBox="${vb}">${solid}<g class="lines">${lines}</g></svg></div><input type="range" min="0" max="100" value="0" step="1" aria-label="${t(T.ui.drag)}"><div class="bar"><svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 5 2 11l5 6M15 5l5 6-5 6"/></svg></div></div><p class="cap">${t(T.ui.drag)}</p>`;
const at = (inner, vb, x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" fill="currentColor">${inner}</svg>`;
const toggle = (fn, opts) => `<div class="bgs" data-${fn}>${opts.map(([v, l], i) => `<button type="button" data-v="${v}" aria-pressed="${!i}">${l}</button>`).join('')}</div>`;
const pair = (a, tag) => a.map(([x, y]) => `<div><dt>${t(x)}</dt><dd>${t(y)}</dd></div>`).join('');

const red = '<svg class="x" viewBox="0 0 100 75" preserveAspectRatio="none" aria-hidden="true"><line pathLength="1" x1="27" y1="66" x2="73" y2="9"/></svg>';
const crimes = () => {
  const L = at(FA, VB.fa, 0, 90, 600, 207), G = '#95c83d', s = (x, y, w, h = w, c = G, extra = '') => sign(c, `x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${VB.sign}" ${extra}`);
  const A = (b, vb = '0 0 1049 385') => `<svg class="art" viewBox="${vb}">${b}</svg>`;
  const items = [
    A(`<g fill="none" stroke="#000" stroke-width="7">${at(FA, VB.fa, 0, 90, 600, 207).replace('fill="currentColor"', 'fill="none" stroke="#000" stroke-width="5" overflow="visible"')}</g>` + s(724, 30, 325)),
    A(at(FA, VB.fa, 224, 400, 600, 207) + s(370, 0, 325), '0 -10 1049 620'),
    A('<rect y="30" width="660" height="325"/><g style="color:#fff">' + at(FA, VB.fa, 30, 90, 600, 207) + '</g>' + s(724, 30, 325)),
    A(`<g style="color:${G}">${L}</g>` + s(724, 30, 325)),
    A(at(FA, VB.fa, 0, 70, 720, 248) + s(800, 70, 248)),
    A(at(BI, VB.bi, 80, 20, 420, 346) + s(600, 20, 346)),
    A(`<g style="filter:drop-shadow(14px 20px 12px rgba(0,0,0,.45))">${L}${s(724, 30, 325)}</g>`),
    A(at(FA, VB.fa, 130, 70, 440, 260).replace('viewBox', 'preserveAspectRatio="none" viewBox') + s(690, 0, 230, 385).replace('viewBox', 'preserveAspectRatio="none" viewBox')),
    A(at(FA, VB.fa, 330, 260, 600, 207) + `<svg x="60" y="0" width="325" height="325" viewBox="${VB.sign}" overflow="visible" fill="none" stroke="${G}" stroke-width="5"><path d="${S1}"/></svg>`, '0 0 1049 470')];
  return `<div class="three crime" data-see>${items.map((x, i) => stage(x + red, '', t(T.crimes[i]))).join('')}</div>`;
};

const sub = (k, col) => { const L = V[k], c = i => `<div class="stage ${i < 1 || i === 3 ? 'w' : ''}"><svg viewBox="${L[i].vb}" role="img" aria-label="NIL">${L[i].s}</svg></div>`;
  return `<div class="subhead"><span class="tag" style="--tag:${col}">${k === 'biz' ? 'BUSINESS' : 'EXPERIENCE'}</span>${toggle('inv', [['', t(T.ui.white)], ['inv', t(T.ui.black)]])}</div><div class="subs" style="--tag:${col}">${c(0)}${c(3)}${c(1).replace('stage ', 'stage w ')}<div class="stage w s">${sign(col)}</div>${c(2).replace('stage ', 'stage w st ')}${c(4).replace('stage ', 'stage w st ')}</div>
  <div class="gap"><button type="button" class="sw" data-copy="${col.toUpperCase()}" style="background:${col};min-height:130px;width:100%"><dl><dt>HEX</dt><dd>${col.toUpperCase()}</dd><dt>RGB</dt><dd>${[1, 3, 5].map(i => parseInt(col.substr(i, 2), 16)).join(' ')}</dd></dl><span class="ok">${t(T.ui.copied)}</span></button></div>`; };

const spec = (en, word, ws, on) => `<div class="spec ${['', 'en', 'pd'][+en]}" data-spec><div class="w" style="font-weight:${on}">${word}</div><div class="weights">${ws.map(([n, w]) => `<button type="button" data-w="${w}" aria-pressed="${w === on}" style="font-weight:${w}">${n}</button>`).join('')}</div></div>`;
const glyphs = (rows, en) => `<div class="glyphs ${en ? 'en' : ''}">${rows.map((r, i) => `${i ? '<i class="br"></i>' : ''}${r.split(' ').map(c => `<span${i === rows.length - 1 ? ' class="d"' : ''}>${c}</span>`).join('')}`).join('')}</div>`;

const FILES = {
  logo: ['sign', ...['logotype', 'lockup'].flatMap(a => ['fa', 'en'].flatMap(b => ['black', 'white'].map(c => `${a}-${b}-${c}`))), 'logotype-bilingual-black', 'logotype-bilingual-white'],
  pattern: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'B1', 'B2', 'B3'].map(x => 'pattern-' + x),
  pictogram: V.pic.flatMap(p => [p.n + '-black', p.n + '-white'])
};
const FONTS = [
  ['yekan', 'YekanBakh', 'یکان‌بخ', 'Yekan', 'ttf', ['Thin', 'Light', 'Regular', 'SemiBold', 'Bold', 'ExtraBold', 'Black', 'ExtraBlack']],
  ['peyda', 'Peyda', 'پیدا', 'Peyda', 'ttf', ['Thin', 'ExtraLight', 'Light', 'Regular', 'Medium', 'SemiBold', 'Bold', 'ExtraBold', 'Black']],
  ['mark', 'MarkPro', 'Mark Pro', 'Mark', 'otf', ['Thin', 'ExtraLight', 'ExtraLightItalic', 'Light', 'Regular', 'Italic', 'Book', 'BookItalic', 'Medium', 'MediumItalic', 'Bold', 'BoldItalic', 'Heavy', 'HeavyItalic', 'Black', 'BlackItalic']]];
const fontPath = (f, w) => `dl/font/${f[1]}-${w}.${f[4]}`;
const fontRows = () => FONTS.map(f => `<div class="ff"><div class="fh"><b style="font-family:${f[3]}"${f[0] === 'mark' ? ' dir="ltr"' : ''}>${f[2]}</b><button type="button" class="btn zip" data-zip="${f[0]}">${t(T.cap.fam)}</button></div><div class="fw">${f[5].map(w => `<button type="button" data-save="${fontPath(f, w)}">${w.replace(/([a-z])([A-Z])/g, '$1 $2')}</button>`).join('')}</div></div>`).join('');
// [preview, identity, kind, [[label, file], …]]
const ST = [
  ...[['group', 'group'], ['card', 'card'], ['exp', 'experience'], ['biz', 'business']].map(([k, n]) => [`img/bc-${k}.svg`, k, 'bc', [['PDF', `nil-visit-card-${n}.pdf`]]]),
  ...[['card', 'card'], ['biz', 'business']].map(([k, n]) => [`img/lh-a4-${n}.webp`, k, 'lh', [['PDF', `nil-${n}-letterhead-a4-a5.pdf`], ['Word A4', `nil-${n}-letterhead-a4.docx`], ['Word A5', `nil-${n}-letterhead-a5.docx`]]]),
  ...['a4', 'mal'].flatMap(s => [['card', 'card'], ['biz', 'business']].map(([k, n]) => [`img/env-${s}-${k}.svg`, k, s, [['PDF', `nil-${n}-envelope-${s === 'mal' ? 'malakhi' : s}.pdf`]]]))];
const stRows = () => `<div class="dls wide">${ST.map(([p, k, kind, fs]) => `<div class="dl st"><div class="stage gray">${img(p, k + ' ' + kind)}</div><p class="nm">${who(k)}<span>${t(T.cap[kind])}</span></p><div class="act"><div>${fs.map(([l, f]) => `<button type="button" data-save="dl/stationery/${f}">${l}</button>`).join('')}</div></div></div>`).join('')}</div>`;
const ZIPS = { all: () => [...Object.entries(FILES).flatMap(([k, a]) => a.flatMap(f => ['svg', 'png'].map(x => `dl/${k}/nil-${f}.${x}`))), ...FONTS.flatMap(f => f[5].map(w => fontPath(f, w))), ...ST.flatMap(s => s[3].map(x => 'dl/stationery/' + x[1])), ...ZIPS.photo()], photo: () => PHOTOS.map(k => `dl/photo/nil-photo-${k}.png`) };
FONTS.forEach(f => ZIPS[f[0]] = () => f[5].map(w => fontPath(f, w)));
const dls = k => `<div class="dls">${FILES[k].map(f => { const p = `dl/${k}/nil-${f}`; return `<div class="dl ${{ pattern: 'pat', pictogram: 'pict' }[k] || ''}"><div class="stage ${/white|pattern/.test(f) ? 'dark' : ''}">${img(p + '.svg', f)}</div><div class="act"><span>${f}</span><div><button type="button" data-save="${p}.svg">SVG</button><button type="button" data-save="${p}.png">PNG</button><button type="button" data-copysvg="${p}.svg">${t(T.cap.copy)}</button></div></div></div>`; }).join('')}</div>`;

const IDS = { group: '#000', card: '#95c83d', exp: '#ff6e6e', biz: '#54bfed' };
const who = (k, size = '') => `<span class="who"><i style="--c:${IDS[k]}"></i>${t(T.cap.ids[k])}${size}</span>`;
const card = k => `<div class="bcard" style="--t:${IDS[k]}">${k === 'group' ? logo('en') : sign(IDS[k])}<div><b>${T.cap.cardT[0]}</b><span>${T.cap.cardT[1]}</span><em>${T.cap.cardT[2]}</em><em>${T.cap.cardT[3]}</em></div></div>`;

/* ---------- section bodies ---------- */
const B = T.brand;
const numberLabel = n => n.toLocaleString(lang === 'fa' ? 'fa' : 'en', { minimumIntegerDigits: 2, useGrouping: false });
function applicationBoard() {
  return `<div class="use-board">
    <div class="board-tools"><span>${t(T.mirror.move)}</span><button type="button">${t(T.mirror.reset)}</button></div>
    <div class="paper-field">${T.mirror.uses.map(([title, copy],i)=>`<article class="paper" tabindex="0" aria-label="${t(title)}">
      <div class="paper-grip"><span>${numberLabel(i+1)}</span><i aria-hidden="true"></i></div>
      <h3>${t(title)}</h3><p>${t(copy)}</p></article>`).join('')}</div>
  </div>`;
}
function enableBoard(board) {
  const field = $('.paper-field',board), cards = $$('.paper',field);
  let top = 1;
  function reset() {
    cards.forEach(card => { card.style.removeProperty('translate'); card.style.removeProperty('z-index'); });
  }
  $('button',board).onclick = reset;
  const observer = new ResizeObserver(reset);
  observer.observe(field);
  for (const card of cards) {
    let drag;
    function move(dx,dy) {
      const bound = field.getBoundingClientRect(), box = card.getBoundingClientRect();
      const clamp = (n,min,max) => Math.max(min,Math.min(n,max));
      const [x,y] = card.style.translate.split(' ').map(parseFloat);
      card.style.translate = `${(x||0)+clamp(dx,bound.left-box.left,bound.right-box.right)}px ${(y||0)+clamp(dy,bound.top-box.top,bound.bottom-box.bottom)}px`;
    }
    card.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0 || (e.pointerType === 'touch' && !e.target.closest('.paper-grip'))) return;
      card.style.zIndex = ++top;
      card.setPointerCapture(e.pointerId);
      drag = e;
      card.classList.add('moving');
    };
    card.onpointermove = e => {
      if (drag?.pointerId !== e.pointerId) return;
      move(e.clientX-drag.clientX,e.clientY-drag.clientY);
      drag = e;
    };
    card.onlostpointercapture = () => {drag = null; card.classList.remove('moving');};
    card.onkeydown = e => {
      const step = e.shiftKey ? 40 : 10;
      const delta = {ArrowUp:[0,-step],ArrowDown:[0,step],ArrowLeft:[-step,0],ArrowRight:[step,0]}[e.key];
      if (delta) { e.preventDefault(); card.style.zIndex=++top; move(...delta); }
    };
  }
  return () => observer.disconnect();
}
let clearBoard;
const ruleList = rules => `<ol class="rules">${rules.map(([a, b], i) => `<li><i>${(i + 1).toLocaleString(lang === 'fa' ? 'fa' : 'en')}</i><b>${t(a)}</b><p>${t(b)}</p></li>`).join('')}</ol>`;
const body = {
  'brand-essence': () => `<p class="say">${t(B.essence)}</p>`,
  'brand-logic': () => `<ol class="chain" data-see><li class="track" aria-hidden="true"><i></i></li>${B.logic.map(x => `<li>${t(x)}</li>`).join('')}</ol>`,
  'brand-role': () => `<dl class="defs">${pair(B.role)}</dl>`,
  'brand-actors': () => `<dl class="defs">${pair(B.actors)}</dl>`,
  'brand-values': () => B.values.map(v => `<section class="brand-value">
    <h3>${t(v.t)}</h3>
    <div><p>${t(v.s)}</p><h4>${t(T.ui.action)}</h4>
      <ul>${v.l.map(x => `<li>${t(x)}</li>`).join('')}</ul>
    </div>
  </section>`).join(''),
  'brand-principles': () => `<dl class="defs">${pair(B.principles)}</dl>`,
  'brand-personality': () => `<div class="two arch">${[0, 1].map(i => `<div class="stage ${i ? 'soft' : 'dark'}">${i ? '' : img(`dl/pattern/nil-pattern-${lang === 'fa' ? 'A7' : 'A4'}.svg`)}<b>${t(B.arch[i][0])}</b><p>${t(B.arch[i][1])}</p></div>`).join('')}</div>`,
  'brand-story': () => `<div class="why">${B.why.map(([a, b]) => `<div><b>${a}</b><p>${t(b)}</p></div>`).join('')}</div>`,
  'logo-sign': () => cmp('480 270 960 540', sign('#95c83d', `x="751.4" y="331.4" width="417.16" height="417.16" viewBox="${VB.sign}"`), V.cons_sign),
  'logo-farsi': () => cmp('927 356 654 368', at(FA, VB.fa, 1031.5, 463.1, 445.5, 153.8), V.cons_fa),
  'logo-english': () => cmp('336.6 355 658 370', at(EN, VB.en, 443, 463.1, 445.8, 153.8), V.cons_en),
  'logo-lockups': () => `${stage(lockup('fa'), 'r mini')}<div class="two gap">${stage(lockup('en'), 'r mini')}${stage(logo('bi'), 'r mini')}</div>`,
  'logo-space': () => `${stage(img('img/clear-lockup.svg', 'clear space'), 'r', t(T.cap.space1))}<div class="two gap">${stage(img('img/clear-logotype.svg', 'clear space'), 'r', t(T.cap.space2))}${stage(img('img/clear-sign.svg', 'clear space'), 'r', t(T.cap.space3))}</div>`,
  'logo-partnership': () => stage(img('img/partnership.svg', 'Snapp! | NIL'), 'r'),
  'logo-media': () => `<div class="two">${stage(img('img/media-grid.svg', 'media icon grid'), 'sq')}${stage(img('img/media-phone.svg', 'app icon on phone'), 'sq')}</div>`,
  'logo-favicon': () => stage(img('img/favicon.svg?v=2', 'favicon in browser tab')),
  'logo-color': () => `<div class="stage r colorstage"><div class="layer on" style="background:#fff" data-l="w"></div><div class="layer" style="background:#000" data-l="b"></div><div class="layer rainbow" data-l="c"></div>${lockup('fa')}</div>${toggle('logobg', [['w', t(T.ui.white)], ['b', t(T.ui.black)], ['c', t(T.ui.colorful)]])}`,
  'logo-crimes': crimes,
  'color-palette': () => `<div class="pal">${T.colors.map(c => `<button type="button" class="sw ${c.k || ''}" data-copy="${c.h}" style="background:${c.h};color:${c.w ? '#fff' : '#000'}${c.b ? ';box-shadow:inset 0 0 0 1px #d9d9d9' : ''}"><dl><dt>HEX</dt><dd>${c.h}</dd>${c.k ? `<dt>RGB</dt><dd>${c.r}</dd><dt>CMYK</dt><dd>${c.c}</dd>` : `<dt>RGB</dt><dd>${c.r}</dd>`}</dl><b>${t(c.n)}</b><span class="ok">${t(T.ui.copied)}</span></button>`).join('')}</div>`,
  'color-usage': () => `<div class="use" data-see><div class="n">${lang === 'fa' ? '۹۰٪' : '90%'}</div><div class="g">${lang === 'fa' ? '۱۰٪' : '10%'}</div></div>`,
  'typography-farsi': () => spec(0, 'کارت بانکی', [['Thin', 100], ['Light', 300], ['Regular', 400], ['Semi Bold', 600], ['Bold', 700], ['Extra Bold', 800], ['Black', 900], ['Extra Black', 950]], 700) + glyphs(['آ ا ب پ ت ث ج چ ح خ د ذ ر ز ژ', 'س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ه ی', '۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹']),
  'typography-english': () => spec(1, 'Mark Pro', [['Hairline', 250], ['Extra Light', 300], ['Light', 350], ['Regular', 400], ['Book', 450], ['Medium', 500], ['Bold', 700], ['Heavy', 800], ['Black', 900]], 700) + glyphs(['A B C D E F G H I J K L M', 'N O P Q R S T U V W X Y Z', 'a b c d e f g h i j k l m', 'n o p q r s t u v w x y z', '0 1 2 3 4 5 6 7 8 9'], 1),
  'typography-peyda': () => spec(2, 'کارت ویزیت', [['Thin', 100], ['Extra Light', 200], ['Light', 300], ['Regular', 400], ['Medium', 500], ['Semi Bold', 600], ['Bold', 700], ['Extra Bold', 800], ['Black', 900]], 800),
  'pattern-gradient': () => { const a = [1, 2, 3, 4, 5, 6, 7], on = 6; return `<div class="pt" data-pt><div class="view">${a.map(i => `<img src="dl/pattern/nil-pattern-A${i}.svg" alt="Pattern A${i}" class="${i === on ? 'on' : ''}">`).join('')}</div><div class="thumbs">${a.map(i => `<button type="button" aria-label="Pattern A${i}" aria-pressed="${i === on}">${img(`dl/pattern/nil-pattern-A${i}.svg`)}</button>`).join('')}</div></div>`; },
  'pattern-linear': () => `<div class="lin">${stage(img('dl/pattern/nil-pattern-B1.svg', 'Pattern B1'), 'r')}<div class="two gap">${stage(img('dl/pattern/nil-pattern-B2.svg', 'Pattern B2'), 'r dark')}${stage(img('dl/pattern/nil-pattern-B3.svg', 'Pattern B3'), 'r dark')}</div></div>`,
  'element-light': () => `<div class="parallel"><div class="column-labels"><b>${t(T.mirror.surface)}</b><b>${t(T.mirror.nil)}</b></div>
    ${T.mirror.parallels.map(([title,mirror,nil])=>`<div><h3>${t(title)}</h3><p>${t(mirror)}</p><p>${t(nil)}</p></div>`).join('')}</div>
    <p class="cap" dir="ltr">OpenStax · Reflection and plane mirrors</p>`,
  'element-mirror': () => `<dl class="defs">${pair(T.mirror.facets)}</dl><p class="afterword">${t(T.mirror.people)}</p>`,
  'element-uses': applicationBoard,
  'element-rules': () => ruleList(T.mirror.rules),
  'icon-base': () => `<div class="two">${stage(img('img/icon-grid.webp', '24px grid'), 'sq')}${stage(img('img/icon-elements.webp', 'base elements'), 'sq').replace('<img', '<img style="object-fit:contain;padding:8%"')}</div>`.replace('<img src="img/icon-grid', '<img style="object-fit:contain;padding:8%" src="img/icon-grid'),
  'icon-pictograms': () => `<div class="pics">${V.pic.map(p => `<div><svg viewBox="${p.vb}" fill="currentColor">${p.s}</svg></div>`).join('')}</div>${toggle('pics', [['', t(T.ui.white)], ['inv', t(T.ui.black)]])}`,
  'icon-icons': () => `<div class="three icons">${V.ico.map(p => stage(`<svg viewBox="${p.vb}" fill="currentColor">${p.s}</svg>`, 'sq')).join('')}</div>`,
  'photography-rules': () => ruleList(T.photoRules),
  'photography-samples': () => `<div class="four">${PHOTOS.map(photo).join('')}</div>`,
  'subbrand-business': () => sub('biz', '#54bfed'),
  'subbrand-experience': () => sub('exp', '#ff6e6e'),
  'stationery-card': () => `<div class="bcset">${Object.keys(IDS).map(k => `<div><p class="name" style="--c:${IDS[k]}"><i></i>${t(T.cap.ids[k])}</p><div class="two">${stage(img(`img/bc-${k}.svg`, k + ' front'), 'paper wide', t(T.cap.cardF))}${stage(card(k), 'paper wide', t(T.cap.cardB))}</div></div>`).join('')}</div>`,
  'stationery-letterhead': () => [['card', 'card'], ['business', 'biz']].map(([f, k]) => `<div class="group"><h3>${who(k)}</h3>${['a4', 'a5'].map((s, i) => `<div class="two keep ${i ? 'gap' : ''}">${stage(img(`img/lh-${s}-${f}.webp`, `${f} ${s} front`), `paper ${s}`, `<span class="szb">${s.toUpperCase()}</span> ${t(T.cap.out)}`)}${stage(img(`img/lb-${s}-${k}.svg`, `${f} ${s} back`), `paper ${s}`, `<span class="szb">${s.toUpperCase()}</span> ${t(T.cap.back)}`)}</div>`).join('')}</div>`).join('') + `<p class="missing">${t(T.cap.noLh)}</p>`,
  'stationery-envelope': () => ['a4', 'mal'].map(s => `<div class="group"><h3>${t(T.cap[s])}</h3><div class="two">${['card', 'biz'].map(k => stage(img(`img/env-${s}-${k}.svg`, `${k} envelope`), 'paper wide', who(k))).join('')}</div></div>`).join('') + `<div class="group"><h3>${t(T.cap.flat)}</h3>${['a4', 'mal'].map((s, i) => `<div class="four ${i ? 'gap' : ''}">${['card', 'biz'].flatMap(k => ['out', 'in'].map(x => stage(img(`img/env-${s}-${k}-${x}.svg`, `${k} ${x}`), 'paper die', `${t(T.cap[s])}, ${t(T.cap[x === 'in' ? 'ins' : 'out'])}`))).join('')}</div>`).join('')}</div><p class="missing">${t(T.cap.noEnv)}</p>`,
  'download-logo': () => `<button type="button" class="btn zip" data-zip="all">${t(T.cap.zip)}</button>${dls('logo')}`,
  'download-font': fontRows,
  'download-stationery': stRows,
  'download-pattern': () => dls('pattern'),
  'download-pictogram': () => dls('pictogram'),
  'download-photo': () => `<button type="button" class="btn zip" data-zip="photo">${t(T.cap.zipPh)}</button><div class="dls">${PHOTOS.map(k => `<div class="dl shots">${photo(k)}<div class="act"><span>${t(T.cap.ph[k])}</span><div><button type="button" data-save="dl/photo/nil-photo-${k}.png">PNG</button></div></div></div>`).join('')}</div>`
};
const secsOf = c => Object.keys(T.sec).filter(s => s.startsWith(c + '-'));
const name = (fa, en) => ({ fa, en });
const pending = (fa, en) => ({ ...name(fa, en), d: T.ui.empty, soon: true });
const pages = { ...T.chapters, architecture: pending('معماری برند', 'Brand architecture'), guardrails: { ...name('مرزها', 'Guardrails'), d: name('۱۲ مرز در چهار حوزه', '12 guardrails in four areas') } };
const chapter = (id, label = pages[id]) => ({ id, label });
const group = (id, fa, en, children) => ({ id, label: name(fa, en), children });
const roots = [
  chapter('home', name('خانه', 'Book')),
  chapter('brand', name('پلتفرم', 'Platform')),
  group('architecture-group', 'معماری', 'Architecture', [chapter('architecture'), chapter('subbrand')]),
  chapter('guardrails'),
  group('guidelines', 'نمودها', 'Guidelines', [
    chapter('element'),
    chapter('verbal'),
    group('visual', 'هویت بصری', 'Visual Identity', ['logo','color','typography','pattern','icon','photography'].map(id => chapter(id))),
    group('applications', 'کاربردها', 'Applications', [chapter('stationery'), chapter('product')])
  ]),
  chapter('skills'),
  chapter('download', name('منابع', 'Assets'))
];
const paths = new Map();
function indexNodes(nodes, parents = []) {
  for (const node of nodes) {
    const path = [...parents, node];
    if (node.children) indexNodes(node.children, path);
    else paths.set(node.id, path);
  }
}
indexNodes(roots);
// Visual identity stops at the page. Section anchors remain available in the article.
const menuSections = id => paths.get(id)?.some(n => n.id === 'visual') ? [] : secsOf(id);
// Home artwork shares a 400 × 500 canvas and the book's existing palette.
function homePreviews() {
  const green = '#95c83d';
  const repeat = (count, draw) => Array.from({length:count}, (_,i) => draw(i)).join('');
  const frame = shapes => `<svg width="100%" height="100%" viewBox="0 0 400 500" fill="none" stroke="white" stroke-width="2">${shapes}</svg>`;
  const dot = (x,y,r=8,color=green) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="none"/>`;
  const oval = (x,y,w,h,angle=0,color='white') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(${angle} ${x} ${y})" stroke="${color}"/>`;
  const box = (x,y,w,h,r=0,color='white') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke="${color}"/>`;
  const line = (d,color='white',width=2) => `<path d="${d}" stroke="${color}" stroke-width="${width}"/>`;
  const radial = (count,shape) => repeat(count,i=>`<g transform="rotate(${360*i/count} 200 250)">${shape(i)}</g>`);
  const sound = (n,cycles) => frame(repeat(n,i=>{
    const t=i/(n-1), h=5+120*Math.sin(Math.PI*t)*(.12+.88*Math.cos(cycles*Math.PI*t)**2);
    return line(`M${36+t*328} ${250-h}v${2*h}`,t<.5?'white':green,160/n);
  }));
  const emblem = (v,tag=green,width=64) => `<svg width="${width}%" viewBox="${v.vb}" style="--tag:${tag}" fill="currentColor">${v.s}</svg>`;
  const pattern = id => img('dl/pattern/nil-pattern-'+id+'.svg');
  const previews = {
    brand:pattern('A3'),
    'architecture-group':frame(repeat(4,i=>line(`M200 ${75+i*65}l146 76-146 76-146-76Z`,i===1?green:'white',i===1?5:2))),
    architecture:frame(line('M200 135V230M75 310V230H325V310M200 230V310')+dot(200,135,40)+repeat(3,i=>box(40+125*i,310,70,70,35))),
    guardrails:frame(repeat(12,i=>line(`M${46+i*28} ${86+Math.abs(i-5.5)*12}v${328-Math.abs(i-5.5)*24}`,i===3||i===8?green:'white',i===3||i===8?6:2))+dot(200,250,10)),
    guidelines:frame(radial(16,i=>oval(200,174,25,83,0,i%4===0?'white':green))),
    element:'<div class="line-peek"></div>',
    verbal:sound(55,4),
    visual:frame(repeat(16,i=>box(57+i%4*76,107+Math.floor(i/4)*76,58,58,i%3===0?29:0,i%3===0?green:'white'))),
    applications:frame(repeat(5,i=>box(52+28*i,170-22*i,184,250,14,i===4?green:'white'))),
    product:frame(box(107,80,186,340,32)+line('M172 101H228M172 400H228')+box(130,179,140,96,12,green)+dot(158,207,10)+line('M145 251H211',green,5)),
    skills:frame(radial(24,i=>line('M200 92V195',i%3===0?'white':green,i%3===0?6:2))+dot(200,250,24)),
    download:pattern('A5'), photography:img('img/photo/market.webp'),
    logo:`<div style="width:52%">${sign()}</div>`,
    color:'<div style="width:100%;height:100%;background:linear-gradient(0deg,#95c83d 10%,#000 10%)"></div>',
    typography:'<div style="font-weight:900;font-size:min(13vw,190px);line-height:1.5">یک</div>',
    pattern:pattern('B2'), icon:emblem(V.pic[2],green,52),
    subbrand:emblem(V.exp[1],'#ff6e6e',66),
    'subbrand-business':emblem(V.biz[2],'#54bfed'),
    'subbrand-experience':emblem(V.exp[2],'#ff6e6e'),
    stationery:`<div style="width:56%">${logo('fa')}</div>`,
    'stationery-card':frame(box(50,160,300,180,12)+dot(285,214,24)+line('M82 283H174M82 303H207')),
    'stationery-letterhead':frame(box(86,88,228,324)+dot(268,130,16)+repeat(6,i=>line(`M118 ${196+i*20}h${i===5?90:164}`))),
    'stationery-envelope':frame(box(43,151,314,198,8)+line('M44 154L200 272L356 154',green,4)+line('M44 347L161 244M356 347L239 244')),
    'download-logo':`<div style="width:65%">${logo('bi')}</div>`,
    'download-font':'<div style="font:800 82px Mark,Yekan">Aa</div>',
    'download-stationery':emblem(V.pic[4]), 'download-pattern':pattern('A7'),
    'download-pictogram':emblem(V.pic[1]), 'download-photo':img('img/photo/travel.webp'),
    'brand-essence':frame(dot(200,250,52)+repeat(5,i=>oval(200,250,72+i*20,72+i*20))),
    'brand-worldview':frame(oval(200,250,155,155)+repeat(7,i=>oval(200,250,22+i*18,155,0,green))+line('M45 250H355')),
    'brand-purpose':frame(radial(8,()=>line('M200 48V173L182 155M200 173L218 155'))+dot(200,250,31)),
    'brand-logic':frame(line('M55 360L345 140')+repeat(5,i=>dot(55+i*72.5,360-i*55,8+4*i,i===4?green:'white'))),
    'brand-role':pattern('A2'),'brand-actors':emblem(V.pic[0]),
    'brand-values':frame(radial(4,i=>oval(200,177,76,76,0,i%2?green:'white'))),
    'brand-principles':frame(repeat(9,i=>line(`M55 ${114+34*i}h290`,i===4?green:'white',i===4?8:2))),
    'brand-personality':pattern('A4'),'brand-story':pattern('A1'),
    'element-origin':frame(oval(146,250,110,110)+oval(254,250,110,110,0,green)+dot(200,250)),
    'element-light':frame(line('M0 250H400')+line('M50 75L173 250L330 75',green,4)+dot(173,250)),
    'element-mirror':frame(repeat(10,i=>oval(200,250,106,164,9*i,i%2?green:'white'))),
    'element-uses':frame(repeat(6,i=>`<g transform="rotate(${(i-3)*14} 200 395)">${box(147,106,106,215,8,i%2?green:'white')}</g>`)),
    'element-rules':frame(repeat(6,i=>line(`M${70+i*52} 120v260`,i%2?green:'white',3))+box(44,94,312,312)),
    'verbal-values':frame(radial(3,()=>oval(200,171,89,89,0,green))),
    'verbal-voice':sound(37,7),'verbal-audiences':frame(radial(6,()=>dot(200,122,22,'white'))+dot(200,250,58)),
    'verbal-story':frame(repeat(11,i=>line(`M-8 ${100+18*i}H100C210 ${100+18*i} 190 ${220+18*i} 300 ${220+18*i}H408`,i%3?green:'white'))),
    'verbal-tone':frame(repeat(4,i=>line(`M65 ${148+i*68}h270`)+dot([200,132,65,268][i],148+i*68,14))),
    'verbal-words':'<div style="font:900 80px Yekan">کلمه</div>'
  };
  previews['guardrails-growth'] = frame(oval(200,250,146,146)+radial(9,()=>dot(200,151,13))+radial(4,()=>dot(200,205,13,'white')));
  previews['guardrails-positioning'] = frame(box(80,130,240,240)+line('M200 60V440M10 250H390')+dot(200,250,44));
  previews['guardrails-narrative'] = frame(repeat(6,i=>oval(95+36*i,250,24+i*8,38+i*22,0,i===5?green:'white')));
  previews['guardrails-relationships'] = frame(line('M200 112L65 342H335Z')+dot(200,112,28)+dot(65,342,28)+dot(335,342,28)+dot(200,265,14,'white'));
  return previews;
}

function homeIndex(nodes, groupId) {
  return `<ul${groupId ? ` id="index-${groupId}" hidden` : ''}>${nodes.map(({ id, children, label }) => {
    const sections = menuSections(id);
    if (children || sections.length) {
      const submenu = children ? homeIndex(children, id) : `<ul id="index-${id}" hidden>${sections.map(key =>
        `<li><a href="#${key}" data-c="${key}">${t(T.sec[key].t)}</a></li>`).join('')}</ul>`;
      return `<li><button type="button" data-c="${id}" aria-expanded="false" aria-controls="index-${id}">${t(label)}</button>${submenu}</li>`;
    }
    return `<li class="${pages[id].soon ? 'soon' : ''}"><a href="#${id}" data-c="${id}">${t(label)}</a></li>`;
  }).join('')}</ul>`;
}
const homeView = () => `<div class="chapter"><section class="cover"><div class="big">${sign()}</div><div class="covertext"><h1>${t(T.home.title)}</h1></div></section>
  <nav class="index" aria-label="${t(T.ui.contents)}">${homeIndex(roots.filter(n => n.id !== "home"))}<div class="peek" aria-hidden="true">${Object.keys(PEEK).map((c, i) => `<div data-c="${c}" class="${i ? '' : 'on'}">${PEEK[c]}</div>`).join('')}</div></nav></div>`;
function skillTable() {
  const copy = T.skills, platforms = ['ChatGPT', 'Claude'];
  const base = 'https://github.com/haanek/brandbook/raw/refs/heads/main/skills/';
  return `<div class="skill-list">
    <aside class="install-guide" aria-labelledby="install-title">
      <div><h2 id="install-title">${t(copy.guide)}</h2><p>${t(copy.installHint)}</p></div>
      <dl dir="ltr">
        <dt>ChatGPT</dt><dd>Plugins → Skills → Add → Upload from your computer</dd>
        <dt>Claude</dt><dd>Plugins → Add → Upload plugin</dd>
      </dl>
    </aside>
    <table aria-label="${t(T.chapters.skills)}">
      <thead><tr><th scope="col">${t(copy.name)}</th><th scope="col">${t(copy.description)}</th>
        ${platforms.map(platform => `<th scope="col">${platform}</th>`).join('')}</tr></thead>
      <tbody>${copy.rows.map(row => `<tr>
        <th scope="row"><bdi>${row.name}</bdi></th><td>${t(row.description)}</td>
        ${platforms.map(platform => `<td><a href="${base + row[platform]}" aria-label="${t(copy.download)} ${row.name} · ${platform}" target="_blank" rel="noopener noreferrer">
          <span>${t(copy.download)}</span><bdi>${platform}</bdi>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 1v9m-4-4 4 4 4-4M2 10v4h12v-4"/></svg>
        </a></td>`).join('')}
      </tr>`).join('')}</tbody>
    </table>
  </div>`;
}
for (const area of T.guardrails.areas) T.sec[area.id] = area;

const dateFormats = {
  fa: new Intl.DateTimeFormat('fa-IR-u-ca-persian', { dateStyle: 'long', timeZone: 'Asia/Tehran' }),
  en: new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'Asia/Tehran' })
};
function chapterHeader(c) {
  const iso = T.updated[c];
  const date = dateFormats[lang].format(new Date(iso));
  return `<header class="title"><h1><span>${t(pages[c])}</span></h1><time class="updated" datetime="${iso}">${lang === 'fa' ? 'از' : 'Since'} ${date}</time></header>`;
}

function guardrailsView() {
  const { intro, introEn, areas } = T.guardrails;
  const en = lang === 'en';
  const digit = n => n.toLocaleString(lang);
  let next = 1;
  return `<article class="chapter guardrails" data-page="guardrails">
    ${chapterHeader('guardrails')}
    <div class="guard-intro">${(en ? introEn : intro).map(p => `<p>${p}</p>`).join('')}</div>
    ${areas.map(area => {
      const { id } = area;
      const rules = en ? area.rulesEn : area.rules;
      const start = next;
      next += rules.length;
      return `<section class="sec guard-area" id="${id}" aria-labelledby="${id}-heading">
        <header><span class="folio" aria-hidden="true">${digit(start)}${en ? '–' : ' تا '}${digit(next - 1)}</span>
          <h2 id="${id}-heading">${en ? area.headingEn : area.t.fa}</h2></header>
        <ol start="${start}">${rules.map(([title, text], i) => `<li>
          <h3><span>${digit(start + i)}.</span> ${title}</h3>
          <p>${text}</p>
        </li>`).join('')}</ol>
      </section>`;
    }).join('')}
  </article>`;
}

const verbal = T.verbal;
for (const { id, title, en } of verbal.sections) {
  T.sec[id] = { t: name(title.replace(/^[۰-۹]+\. /, ''), en) };
}

const PEEK = homePreviews();

function verbalView() {
  const { values, voice, audiences, story, tone, words } = verbal;
  const paragraphs = texts => texts.map(text => `<p>${text}</p>`).join('');
  const prose = texts => `<div class="v-prose">${paragraphs(texts)}</div>`;
  const heading = title => `<h3>${title}</h3>`;
  const passage = ([title, ...texts]) => heading(title) + prose(texts);
  const number = i => i.toLocaleString('fa');
  function term(text) {
    const split = text.indexOf(':') + 1;
    return `<b>${text.slice(0, split)}</b>${text.slice(split)}`;
  }
  const lines = items => `<div class="v-lines">${items.map(x => `<p>${term(x)}</p>`).join('')}</div>`;
  const rows = items => `<dl class="v-rows">${items.map(([title, ...texts], i) =>
    `<div${items === voice.items ? ` id="verbal-voice-${i+1}"` : ''}><dt>${title}${items === voice.items ? sound(i) : ''}</dt><dd>${paragraphs(texts)}</dd></div>`).join('')}</dl>`;
  function sound(i) {
    // Abstract ink strokes for each navigation link, not measured audio.
    const strokes = Array.from({length: 21}, (_, n) => {
      const t = n / 20;
      const h = 2 + 41 * Math.sin(Math.PI * t) ** 2 * (.66 + .34 * Math.cos((n - 10) * (i + 1) * .32));
      return `<path d="M${2+n*4.8} ${46-h}v${2*h}"/>`;
    });
    return `<svg aria-hidden="true" viewBox="0 0 100 92" stroke="currentColor" stroke-width="2.8" stroke-linecap="round">${strokes.join('')}</svg>`;
  }
  function quality([label], i) {
    return `<a href="#verbal-voice-${i+1}">${sound(i)}${label.split(' ').slice(1).join(' ')}</a>`;
  }
  function chart(axes) {
    return `<div>${axes.map((axis, i) => {
        const [right, left] = axis.split(/[○●][○●─\s]*[○●]/);
        const dots = axis.match(/[○●]/g);
        const base = tone.default.axes[i].match(/[○●]/g).indexOf('●');
        return `<div class="v-axis" role="img" aria-label="${axis}">
          <span>${right.trim()}</span><div>${dots.map((dot,j) => `<i class="${base === j ? 'baseline ' : ''}${dot === '●' ? 'target' : ''}"></i>`).join('')}</div><span>${left.trim()}</span>
        </div>`;
      }).join('')}</div>`;
  }
  function profile({ title, axes, note }) {
    return `<figure class="v-profile"><figcaption>${title}</figcaption>${chart(axes)}</figure>${prose([note])}`;
  }
  function channel({ title, intro, examples, axes }, i) {
    const links = tone.channels.map((item,k) =>
      `<a href="#verbal-tone-${k+1}" aria-label="${item.title}" title="${item.title}" ${k===i ? 'aria-current="location"' : ''}>${number(k+1)}</a>`).join('');
    return `<section class="v-channel" id="verbal-tone-${i+1}">
      <header><h4>${title}</h4><nav aria-label="نقاط تماس">${links}</nav></header>
      <div class="v-context">
        <p>${intro}</p>
        <div class="v-scale">${chart(axes)}
          <label class="v-compare"><input type="checkbox">مقایسه با لحن غالب نیل</label>
        </div>
      </div>
      <div class="v-examples">${examples.map(text => {
        const split = text.indexOf(':') + 1;
        return `<div><b>${text.slice(0, split)}</b><p>${text.slice(split).trim()}</p></div>`;
      }).join('')}</div>
    </section>`;
  }
  function glossary({ title, intro, rows: [labels, ...entries] }) {
    return `${passage([title, intro])}<table aria-label="${title}">
      <thead><tr>${labels.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead>
      <tbody>${entries.map(([key,...cells]) => `<tr><th scope="row"><bdi>${key}</bdi></th>
        ${cells.map((x,i) => `<td data-label="${labels[i+1]}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  const [foundation, opening, ...rest] = values.foundation;
  const [tagTitle, before, tagline, after] = story.tag;
  const blocks = [
    heading(foundation) + `<p class="v-opening">${opening}</p>` + prose(rest) + passage(values.intro)
      + `<dl class="v-rows">${values.items.map(([title, origin, text]) =>
        `<div><dt>${title}<small>${origin}</small></dt><dd><p>${text}</p></dd></div>`).join('')}</dl>`,
    prose([voice.intro]) + rows(voice.items),
    prose([audiences.intro]) + rows(audiences.items),
    prose([story.intro]) + rows(story.items) + passage([tagTitle, before])
      + `<p class="v-tag"><span>${tagline}</span></p>` + prose([after]),
    prose([tone.intro])
      + heading(tone.dominant)
      + profile(tone.default) + passage(tone.touchpoints)
      + tone.channels.map(channel).join('') + passage(tone.community),
    prose([words.intro]) + `<div class="v-find">${art(V.pic[6].s, V.pic[6].vb, 'aria-hidden="true"')}<input type="search" aria-label="جست‌وجو در واژه‌نامه" placeholder="جست‌وجو در واژه‌نامه"><output></output></div>`
      + words.tables.map(table => `<div class="v-dictionary">${glossary(table)}</div>`).join('') + passage(words.writing.slice(0,2))
      + lines(words.writing.slice(2,-1)) + prose(words.writing.slice(-1))
  ];
  const iso = T.updated.verbal;
  return `<article class="chapter" data-page="verbal">
    <div class="verbal" lang="fa" dir="rtl">
      <header class="v-index">
        <div>
          <h1><span>${verbal.title}</span></h1>
          <div class="v-edition"><time datetime="${iso}">از ${dateFormats.fa.format(new Date(iso))}</time><span>${verbal.edition}</span></div>
          <nav class="v-sound" aria-label="ویژگی‌های صدای نیل">${voice.items.map(quality).join('')}</nav>
        </div>
        <nav class="v-contents" aria-label="${verbal.contents}">
          <b>${verbal.contents}</b>${verbal.sections.map(({id,title}) => `<a href="#${id}">${title}</a>`).join('')}
        </nav>
      </header>
      ${verbal.sections.map(({id,title},i) => `<section class="sec" id="${id}">
        <h2><span>${number(i+1)}.</span> ${title.slice(title.indexOf(' ')+1)}</h2>${blocks[i]}
      </section>`).join('')}
    </div></article>`;
}

const chapterView = c => {
  if (c === 'verbal') return verbalView();
  const C = pages[c];
  return `<article class="chapter" data-page="${c}">${chapterHeader(c)}${c === 'skills' ? skillTable() : C.soon ? `<div class="lead empty">${C.p ? `<p>${t(C.p)}</p>` : ''}<p>${t(T.ui.empty)}</p></div>` : ''}${secsOf(c).map((s,i) => { const d = T.sec[s]; return `<section class="sec${c === 'element' ? ' essay' : ''}" id="${s}">${c === 'element' ? `<span class="folio" aria-hidden="true">${numberLabel(i+1)}</span>` : ''}<h2>${t(d.t)}</h2>${d.p ? `<div class="${/worldview|purpose/.test(s) ? 'say' : 'lead'}">${t(d.p).map(p => `<p>${p}</p>`).join('')}</div>` : ''}${body[s] ? body[s]() : ''}</section>`; }).join('')}</article>`; };

let cur = null, spy = [], lock = 0;
// Only sibling pages in these groups share a scrolling document.
const continuous = new Set(['architecture-group', 'visual', 'applications']);
function stream(view) {
  const parent = paths.get(view).at(-2);
  return continuous.has(parent?.id) ? parent.children : [paths.get(view).at(-1)];
}
const viewHTML = v => v === 'home' ? homeView() : v === 'guardrails' ? guardrailsView()
  : stream(v).map(node => chapterView(node.id)).join('');
let articles = [];
function positionVisualMarker() {
  const active = $('#toc [data-c="visual"] .ch.on');
  if (active) $('.mark', active.parentElement).style.setProperty('--center', (active.offsetTop + active.offsetHeight / 2) + 'px');
}
function activate(view) {
  cur = view;
  const article = articles.find(a => a.dataset.page === view);
  spy = article ? $$('.sec', article) : [];
  reveal();
  positionVisualMarker();
  labels();
}
const secLinks = c => menuSections(c).map(s => `<li><a href="#${s}">${T.sec[s].t.en}</a></li>`).join('');
// The sidebar and the second pane of the menu share the same nested branches.
function entry(node) {
  const title = node.label.en;
  return node.children ? `<button class="branch" type="button" aria-expanded="false">${title}</button>`
    : `<a href="#${node.id}">${title}</a>`;
}
const marker = `<li class="mark" aria-hidden="true">${wave}</li>`;
function branches(nodes, visual = false) {
  return `<ul>${visual ? marker : ''}${nodes.map(node => {
    const { id, children } = node;
    const items = children ? branches(children, id === 'visual') : menuSections(id).length
      ? `<ul class="sections">${marker}${secLinks(id)}</ul>` : '';
    return `<li class="ch${pages[id]?.soon ? ' soon' : ''}" data-c="${id}">${entry(node)}${items ? `<div class="fold">${items}</div>` : ''}</li>`;
  }).join('')}</ul>`;
}
const tocHTML = () => `<div class="tree">${branches(roots)}</div>`;
const navHTML = () => roots.map(node => {
  const { id, children, label } = node, C = pages[id];
  const items = children ? branches(children, id === 'visual') : menuSections(id).length ? `<ul class="sections">${secLinks(id)}</ul>` : '';
  const toggle = items && !children ? `<button type="button" aria-expanded="false" aria-label="${label.en}"></button>` : C?.soon ? `<small>${T.ui.soon.en}</small>` : '';
  const panel = id === 'home' ? '' : `<div class="sub"><div><p class="pt-t">${label.en}</p>${items || `<p class="pt-e">${(C.soon ? T.ui.empty : C.d).en}</p>`}</div></div>`;
  return `<div class="g${C?.soon ? ' soon' : ''}" data-c="${id}"><div class="row">${entry(node)}${toggle}</div>${panel}</div>`;
}).join('');
let currentRoot;
function previewRoot(id) {
  updateTitle(roots.find(node => node.id === id) || paths.get(cur)[0]);
}
function updateTitle(root) {
  if (root === currentRoot) return;
  const word = $('#context'), next = root.label.en;
  const direction = roots.indexOf(root) > roots.indexOf(currentRoot) ? 1 : -1;
  $('.reel .leaving')?.remove();
  word.getAnimations().forEach(animation => animation.cancel());
  if (currentRoot && !still) {
    const old = document.createElement('span');
    old.className = 'leaving';
    old.ariaHidden = 'true';
    old.textContent = word.textContent;
    word.before(old);
    const timing = { duration: 380, easing: 'cubic-bezier(.22,.8,.2,1)' };
    old.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-100 * direction}%)` }], timing).onfinish = () => old.remove();
    word.animate([{ transform: `translateY(${100 * direction}%)` }, { transform: 'translateY(0)' }], timing);
  }
  currentRoot = root;
  word.textContent = next;
  document.title = 'Brand ' + next;
}
function labels() {
  document.documentElement.lang = lang;
  $('#langname').textContent = t(T.ui.other);
  $('#open').ariaLabel = t(T.ui.menu); $('#close').ariaLabel = t(T.ui.close); $('#src').textContent = t(T.ui.src);
  updateTitle(paths.get(cur)[0]);
}
function openCh(li, open) {
  if (!$(':scope > .fold', li)) return;
  li.classList.toggle('open', open);
  li.lastElementChild.inert = !open;
  li.firstChild.setAttribute('aria-expanded', open);
}
function reveal() {
  const path = paths.get(cur);
  $$('.sections [aria-current]').forEach(a => {
    a.removeAttribute('aria-current');
    a.classList.remove('on');
  });
  $$('#toc .ch, #nav .ch, #nav .g').forEach(li => {
    const active = path.some(node => node.id === li.dataset.c);
    li.classList.toggle('on', active);
    openCh(li, active);
    const link = $(':scope > a, :scope > .row > a', li);
    if (link) li.dataset.c === cur ? link.setAttribute('aria-current','page') : link.removeAttribute('aria-current');
  });
}
function show(view, first) {
  cur = view; const home = view === 'home';
  document.body.className = document.body.className.replace(/\b(home|inner)\b/g, '').trim() + (home ? ' home' : ' inner');
  $('main').innerHTML = viewHTML(view);
  if (first) $('main > .chapter').classList.add('intro');
  articles = $$('main > [data-page]');
  activate(view);
  wire();
}
/* Changing the text language rewrites words in place. Nothing is rebuilt, so menus, sliders,
   open rows and the reading position stay exactly where they were. */
function morph(a, b) {
  if (a.nodeName.toLowerCase() === 'svg') return;
  const A = [...a.childNodes], Z = [...b.childNodes];
  if (A.length !== Z.length || A.some((n, i) => n.nodeName !== Z[i].nodeName)) return a.replaceChildren(...Z);
  A.forEach((n, i) => { const m = Z[i];
    if (n.nodeType === 3) { if (n.data !== m.data) n.data = m.data; }
    else if (n.nodeType === 1) { for (const k of ['href', 'src', 'alt', 'aria-label']) { const v = m.getAttribute(k); if (v !== null && v !== n.getAttribute(k)) n.setAttribute(k, v); } morph(n, m); } });
}
const into = (el, html) => { const d = document.createElement('template'); d.innerHTML = html; morph(el, d.content); };
function setLang(l) {
  const hold = scrollY > 40 && $$('main .title,main .sec>*,.index li').find(e => e.getBoundingClientRect().bottom > 130), y = hold && hold.getBoundingClientRect().top;
  lang = l; try { localStorage.setItem('nil-text', l); } catch {}
  labels(); if (cur !== 'verbal') into($('main'), viewHTML(cur));
  if (hold && hold.isConnected) scrollBy({ top: hold.getBoundingClientRect().top - y, behavior: 'instant' });
  mark();
}
function mark() {
  document.body.classList.toggle('down', scrollY > 60);
  if (articles.length > 1) {
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const visible = bottom ? articles.at(-1) : articles.findLast(a => a.getBoundingClientRect().top <= innerHeight * .25);
    if (visible && visible.dataset.page !== cur) {
      activate(visible.dataset.page);
      history.replaceState(null, '', '#' + cur);
    }
  }
  if (!spy.length) return;
  let i = 0; spy.forEach((s, k) => { if (s.getBoundingClientRect().top < innerHeight * .42) i = k; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && scrollY > 40) i = spy.length - 1;
  for (const sub of $$('.on > .fold > .sections, .g.on > .sub > div > .sections')) {
    const links = $$('a', sub);
    if (links[i]?.classList.contains('on')) continue;
    links.forEach((a,k) => {
      a.classList.toggle('on', k === i);
      k === i ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current');
    });
    $('.mark', sub)?.style.setProperty('--i', i);
  }
}
function route(first) {
  const hash = decodeURIComponent(location.hash.slice(1)) || 'home';
  const legacyElement = new Map([['element-worlds','element-light'],['element-role','element-origin'],['element-recognition','element-uses'],['element-essence','element-rules'],['element-path','element-rules']]);
  const h = legacyElement.get(hash) || (['skills-chatgpt', 'skills-claude'].includes(hash) ? 'skills' : hash), isSec = Object.hasOwn(T.sec, h) || /^verbal-(?:voice-[1-5]|tone-[1-6])$/.test(h), view = isSec ? h.split('-')[0] : (paths.has(h) ? h : 'home');
  const fresh = !articles.some(a => a.dataset.page === view);
  const samePage = view === cur;
  if (fresh) show(view, first);
  else activate(view);
  closeMenu();
  if (isSec) {
    document.getElementById(h)?.scrollIntoView({ behavior: !samePage || still ? 'instant' : 'smooth' });
  } else {
    const article = articles.find(a => a.dataset.page === view);
    scrollTo({ top: article ? article.getBoundingClientRect().top + scrollY : 0, behavior: 'instant' });
  }
  mark();
}

/* ---------- behaviour ---------- */
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const seen = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; seen.unobserve(e.target); e.target.classList.add('seen'); if (e.target.hasAttribute('data-cmp')) sweep(e.target); }), { threshold: .35 });
const setX = (c, v) => { c.style.setProperty('--x', v + '%'); $('input', c).value = v; };
function sweep(c) { // the construction wipes in once, then rests where half of it shows
  if (still) return setX(c, 50);
  const t0 = performance.now(), D = 2400; c._run = 1;
  const f = n => { if (!c._run) return; const k = Math.min(1, (n - t0) / D), e = k < .62 ? (1 - (1 - k / .62) ** 3) * 100 : 100 - (1 - Math.cos(Math.PI * (k - .62) / .38)) / 2 * 50; setX(c, e.toFixed(2)); if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
function wireVerbal() {
  const normalize = s => s.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s‌ٔ]/g,'');
  const field = $('.v-find input');
  const entries = $$('.v-dictionary tbody tr').map(row => [row, normalize(row.textContent)]);
  field.oninput = () => {
    const query = normalize(field.value);
    let count = 0;
    for (const [row, text] of entries) {
      row.hidden = !text.includes(query);
      if (!row.hidden) count++;
    }
    $$('.v-dictionary').forEach(group => group.hidden = !queryIsVisible(group));
    $('.v-find output').textContent = query ? count.toLocaleString('fa') + ' نتیجه' : '';
  };
  function queryIsVisible(group) { return !!$('tbody tr:not([hidden])', group); }
}
function wire() {
  if (cur === 'verbal') wireVerbal();
  clearBoard?.();
  const board = $('.use-board');
  clearBoard = board ? enableBoard(board) : null;
  $$('[data-cmp]').forEach(c => { setX(c, 0); seen.observe(c); const inp = $('input', c);
    inp.addEventListener('input', () => { c._run = 0; c.style.setProperty('--x', inp.value + '%'); });
    const mv = e => { const r = c.getBoundingClientRect(); c._run = 0; setX(c, Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)).toFixed(1)); };
    inp.addEventListener('pointerdown', e => { mv(e); const m = ev => mv(ev), u = () => { removeEventListener('pointermove', m); removeEventListener('pointerup', u); removeEventListener('pointercancel', u); }; addEventListener('pointermove', m); addEventListener('pointerup', u); addEventListener('pointercancel', u); }); });
  $$('[data-see]').forEach(e => seen.observe(e));
  $$('.index li > [data-c]').forEach(a => ['mouseenter', 'focus'].forEach(ev => a.addEventListener(ev, () => $$('.peek>div').forEach(p => p.classList.toggle('on', p.dataset.c === a.dataset.c)))));
}
const press = b => $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b));
let toastT; const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 1800); };
const copy = async (s, el) => { try { await navigator.clipboard.writeText(s); if (el) { el.classList.add('did'); setTimeout(() => el.classList.remove('did'), 1400); } else toast(t(T.ui.copied)); } catch { toast(s.length < 40 ? s : t(T.ui.failed)); } };

document.addEventListener('click', async e => {
  const q = s => e.target.closest(s); let b;
  if (b = q('.index button[aria-controls]')) {
    const expand = b.getAttribute('aria-expanded') !== 'true';
    const rootButton = b.closest('.index > ul > li').firstElementChild;
    previewRoot(expand || b !== rootButton ? rootButton.dataset.c : null);
    for (const button of $$(':scope > li > button', b.parentElement.parentElement)) {
      const open = button === b && expand;
      button.setAttribute('aria-expanded', open);
      button.nextElementSibling.hidden = !open;
    }
    return;
  }
  if (b = q('.ch > .branch, .ch.on > a[aria-expanded]')) {
    e.preventDefault();
    const li = b.parentElement, expand = !li.classList.contains('open');
    const root = li.closest('.tree > ul > li');
    if (root) previewRoot(expand || li !== root ? root.dataset.c : null);
    for (const sibling of li.parentElement.children) openCh(sibling, sibling === li && expand);
    return;
  }
  // Navigate once, before the browser can jump to the fragment on its own.
  if ((b = q('a[href^="#"]')) && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !b.target && !b.hasAttribute('download')) {
    e.preventDefault();
    if (b.hash !== location.hash) history.pushState(null, '', b.href);
    return route();
  }
  if (b = q('[data-copy]')) return copy(b.dataset.copy, b);
  if (b = q('[data-copysvg]')) { const r = await fetch(b.dataset.copysvg).catch(() => 0); return r ? copy(await r.text()) : toast(t(T.ui.failed)); }
  if (b = q('[data-w]')) { press(b); return $('.w', b.closest('[data-spec]')).style.fontWeight = b.dataset.w; }
  if (b = q('.thumbs button')) { press(b); const i = $$('button', b.parentElement).indexOf(b); return $$('.view img', b.closest('[data-pt]')).forEach((m, k) => m.classList.toggle('on', k === i)); }
  if (b = q('[data-logobg] button')) { press(b); const s = b.closest('section'), v = b.dataset.v; $$('.layer', s).forEach(l => l.classList.toggle('on', l.dataset.l === v)); const a = $('.colorstage>svg', s); a.outerHTML = lockup('fa', v === 'c' ? '#fff' : '#95c83d').replace('<svg ', `<svg style="color:${v === 'w' ? '#000' : '#fff'}" `); return; }
  if (b = q('[data-inv] button')) { press(b); return $('.subs', b.closest('section')).className = 'subs ' + b.dataset.v; }
  if (b = q('[data-pics] button')) { press(b); return $('.pics', b.closest('section')).className = 'pics ' + b.dataset.v; }
  if (b = q('#nav .row button')) {
    clearTimeout(aim);
    const group = b.closest('.g');
    const toggle = group !== hovered || !e.detail;
    hovered = null;
    return openG(toggle && group.classList.contains('open') ? null : group);
  }
  if (b = q('[data-save]')) return save([b.dataset.save]);
  if (b = q('[data-zip]')) return save(ZIPS[b.dataset.zip](), b);
});

/* downloads: the page asks, the viewer confirms */
let dl = null; document.body.classList.add('nodl');
// On claude.ai the viewer confirms each save; on an ordinary web host the browser saves the file itself.
const own = !window.claude && { save: async ({ filename, data }) => { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); } };
Promise.resolve(own || window.claude.use?.('downloads')).then(d => { if (d) { dl = d; document.body.classList.remove('nodl'); } }).catch(() => {});
const script = u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.append(s); });
// Word files live as artifact assets; everything else is a file of the page
const BLOB = { 'nil-card-letterhead-a4.docx': 'aab4df5ba9283caca4c4235a114ac9f7', 'nil-card-letterhead-a5.docx': '12ad6772d2e89fea5be2b5b48619c35c', 'nil-business-letterhead-a4.docx': 'ad257b5bff4dfa2fcd8138581ef0f1e3', 'nil-business-letterhead-a5.docx': '88511cc3bf648b517820e55be526a5b7' };
const grab = async p => { const id = !own && BLOB[p.split('/').pop()], r = await fetch(id ? '/_blob/' + id : p); if (!r.ok) throw Error(p); return r.blob(); };
async function save(list, btn) {
  if (!dl || lock) return; lock = 1; let label;
  try {
    if (list.length === 1) await dl.save({ filename: list[0].split('/').pop(), data: await grab(list[0]) });
    else { if (!window.JSZip) await script(own ? 'js/jszip.min.js' : 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'); const z = new JSZip(); label = btn.textContent; let n = 0;
      for (const f of list) { z.file(f.slice(3), await grab(f)); btn.textContent = `${++n} / ${list.length}`; }
      btn.textContent = label; await dl.save({ filename: btn.dataset.zip === 'all' ? 'NIL-brand-assets.zip' : btn.dataset.zip === 'photo' ? 'NIL-photos.zip' : `NIL-font-${btn.dataset.zip}.zip`, data: await z.generateAsync({ type: 'blob' }) }); }
  } catch (err) { if (!/declin|cancel|abort/i.test(err?.code + err?.message)) toast(t(T.ui.failed)); }
  if (label) btn.textContent = label;
  lock = 0;
}

/* menu */
const menu = $('#menu'), wide = matchMedia('(min-width:901px)');
function openG(g) {
  previewRoot(g?.dataset.c);
  $$('#nav .g').forEach(x => {
    const open = x === g;
    x.classList.toggle('open', open);
    $('.row button', x)?.setAttribute('aria-expanded', open);
    const panel = $('.sub', x);
    if (panel) panel.inert = !open;
  });
}
const openMenu = () => {
  reveal(); mark();
  openG(cur === 'home' ? (wide.matches ? $('#nav .g:not([data-c="home"])') : null) : $('#nav .g.on'));
  menu.classList.add('open'); $('#close').focus();
  if (!wide.matches) $('#nav .g.open')?.scrollIntoView({ block: 'center' });
};
function closeMenu() { if (menu.classList.contains('open')) { clearTimeout(aim); previewRoot(null); menu.classList.remove('open'); $('#open').focus({ preventScroll: true }); } }
$('#open').onclick = openMenu; $('#close').onclick = closeMenu; $('.veil').onclick = closeMenu;
addEventListener('keydown', e => e.key === 'Escape' && closeMenu());
let aim, hovered; const overRow = e => wide.matches && e.target.closest('.g:not([data-c=home]) .row')?.parentElement;
$('#nav').addEventListener('mouseover', e => { clearTimeout(aim); const g = overRow(e); hovered = null; if (g && !g.classList.contains('open')) aim = setTimeout(() => { hovered = g; openG(g); }, 110); }); // short pause, so crossing other rows on the way to the sections is fine
$('#nav').addEventListener('focusin', e => { const g = overRow(e); if (g && e.target.matches('a:focus-visible')) openG(g); });

const soft = f => document.startViewTransition && !still ? document.startViewTransition(f) : f();
$('#lang').onclick = () => soft(() => setLang(lang === 'fa' ? 'en' : 'fa'));
// have both languages' fonts ready, so the first switch does not flash
const warm = () => ['Yekan', 'Mark'].forEach(f => [400, 500, 600, 700, 800, 900].forEach(w => document.fonts.load(`${w} 16px ${f}`, f === 'Mark' ? 'A' : 'ب')));
(window.requestIdleCallback || setTimeout)(warm);
$('.head .logo').innerHTML = logo('fa');
addEventListener('scroll', mark, { passive: true }); addEventListener('hashchange', () => route());
$('#toc').innerHTML = tocHTML();
const markerObserver = new ResizeObserver(positionVisualMarker);
$$('#toc [data-c="visual"] .ch').forEach(row => markerObserver.observe(row));
const rows = nodes => nodes.length + Math.max(...nodes.map(n => n.children ? rows(n.children) : .86 * menuSections(n.id).length));
$('#toc').style.setProperty('--n', rows(roots));
$('#nav').innerHTML = navHTML();
route(true);
}
