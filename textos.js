// Animaciones de texto: letras que suben, palabras que se encienden, números que cuentan, cintas y filas que corren.
import { estampa, PROP } from './logo.js';
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const parte = (nodo, cta) => [...nodo.childNodes].forEach(n => {
  if (n.nodeType === 1) return parte(n, cta);
  if (n.nodeType !== 3 || !n.data.trim()) return;
  const f = document.createDocumentFragment();
  n.data.split(/(\s+)/).forEach(p => {
    if (!p) return; if (/^\s+$/.test(p)) return f.append(' ');
    const w = document.createElement('x-w');
    for (const l of p) { const e = document.createElement('x-l'); e.textContent = l; e.style.setProperty('--i', cta.n++); w.append(e); }
    f.append(w);
  });
  n.replaceWith(f);
});

/* Título: 'abajo' (aún no entra), 'in' (visible), 'sube' (ya salió por arriba) */
export const titulo = el => {
  if (quieto || el.classList.contains('tl')) return el;
  const t = el.textContent.replace(/\s+/g, ' ').trim(), c = { n: 0 };
  parte(el, c); el.style.setProperty('--paso', Math.min(26, 620 / c.n) + 'ms'); el.setAttribute('aria-label', t); el.classList.add('tl'); return el;
};
export const estado = (el, e) => { if (el._e === e) return; el._e = e; el.classList.toggle('in', e === 'in'); el.classList.toggle('sube', e === 'sube'); };
const vigia = new IntersectionObserver(v => v.forEach(x => estado(x.target, x.isIntersecting ? 'in' : x.boundingClientRect.top > 0 ? 'abajo' : 'sube')), { rootMargin: '-6% 0px -12% 0px' });
export const alVer = el => { titulo(el); if (!quieto) vigia.observe(el); };

/* Cambia el texto de un título: el nuevo sube letra por letra */
export const cambia = (el, t) => {
  if (quieto) { el.textContent = t; return; }
  el.classList.remove('tl', 'in', 'sube'); el._e = 0; el.textContent = t; titulo(el); void el.offsetWidth; estado(el, 'in');
};

/* Párrafo que se enciende palabra por palabra con el scroll */
const parrafos = [];
export const enciende = el => { if (quieto) return; el.innerHTML = el.textContent.trim().split(/\s+/).map(p => `<x-p>${p}</x-p>`).join(' '); parrafos.push({ el, p: [...el.children], u: -1 }); };

/* Números que cuentan al aparecer */
const cuenta = new IntersectionObserver(v => v.forEach(x => { if (x.isIntersecting) numero(x.target); else x.target._n = 0; }), { threshold: .6 });
export const numero = (el, desde = 0) => {
  if (quieto || el._n) return; el._n = 1; const o = el._o ??= el.textContent, m = [...o.matchAll(/[\d.]+/g)].pop(), fin = +m[0], dec = (m[0].split('.')[1] || '').length, t0 = performance.now();
  const paso = t => { const k = clamp((t - t0) / 1500), e = 1 - Math.pow(1 - k, 4); el.textContent = o.slice(0, m.index) + (desde + (fin - desde) * e).toFixed(dec) + o.slice(m.index + m[0].length); if (k < 1 && el._n) requestAnimationFrame(paso); else el.textContent = o; };
  requestAnimationFrame(paso);
};
export const alContar = el => { if (!quieto) cuenta.observe(el); };

/* Cintas diagonales: palabra rellena y palabra en contorno, en sentidos opuestos */
const FILAS = 6;
const loseta = (txt, color, hueca, alto) => {
  const d = 1.5, c = document.createElement('canvas'), x = c.getContext('2d'), f = `900 ${alto * .8 * d}px Fraunces, serif`; x.font = f;
  const an = x.measureText(txt).width, r = alto * .17 * d, sep = alto * .3 * d; c.width = Math.ceil(an + sep * 2 + r * 2); c.height = Math.ceil(alto * d);
  x.font = f; x.textBaseline = 'alphabetic'; x.fillStyle = x.strokeStyle = color; x.lineJoin = 'round'; const b = alto * .76 * d;
  const dibuja = m => { x[m + 'Text'](txt, sep / 2, b); };
  if (hueca) { x.lineWidth = 3.4 * d; dibuja('stroke'); x.globalCompositeOperation = 'destination-out'; dibuja('fill'); } else { x.globalAlpha = .5; dibuja('fill'); }
  x.globalCompositeOperation = 'source-over'; estampa(x, 'escudo', an + sep * 1.5 + r, b - alto * .27 * d, alto * .56 * d, color);
  return { u: c.toDataURL(), w: c.width / d };
};
export const cintas = (el, H) => {
  const alto = clamp(H * .235, 120, 250), txt = el.dataset.t, col = el.dataset.c; el.innerHTML = '';
  const L = [loseta(txt, col, true, alto), loseta(txt, col, false, alto)];
  el._f = Array.from({ length: FILAS }, (_, i) => { const l = L[i % 2], d = document.createElement('div'); d.style.cssText = `height:${alto}px;width:calc(100% + ${l.w}px);background:url(${l.u}) 0 0/${l.w}px ${alto}px repeat-x`; el.append(d); return { d, w: l.w, s: i % 2 ? 1 : -1, o: i * .37 * l.w }; });
};
export const mueveCintas = (el, t, y) => el._f?.forEach(f => { const v = f.o + f.s * (t * 26 + y * .22), k = ((v % f.w) + f.w) % f.w; f.d.style.transform = `translate3d(${(-k).toFixed(1)}px,0,0)`; });

/* Filas de servicios */
const filas = [];
export const corre = (el, a, s) => { const g = a.map(x => `<span>${x}</span>`).join(''); el.innerHTML = `<div>${g}</div><div aria-hidden="true">${g}</div><div aria-hidden="true">${g}</div>`; filas.push({ el, s }); };

export const textos = (t, y, H) => {
  if (quieto) return;
  for (const p of parrafos) { const r = p.el.getBoundingClientRect(); if (r.top > H || r.bottom < 0) continue; const n = p.p.length, q = clamp((H * .97 - r.top) / (H * (innerWidth <= 860 ? .14 : .32) + r.height * .8)) * (n + 5); if (Math.abs(q - p.u) < .02) continue; p.u = q; p.p.forEach((w, i) => w.style.opacity = (.16 + .84 * clamp((q - i) / 5)).toFixed(2)); }
  for (const f of filas) { const r = f.el.getBoundingClientRect(); if (r.top > H || r.bottom < 0) continue; const w = f.el.firstChild.offsetWidth, v = f.s * (t * 40 + y * .35), k = ((v % w) + w) % w; f.el.style.transform = `translate3d(${(-k).toFixed(1)}px,0,0)`; }
};
