// Escena de los seis rubros: etiquetas que cuelgan como péndulos y el detalle de cada servicio
import { titulo, estado } from './textos.js';
const $ = (s, r = document) => r.querySelector(s), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
// x, y, ancho y alto de cada etiqueta en la foto de 1672 x 941, y el punto del ojal del que cuelga
const POS = [[129, 534, 232, 327, 273, 568], [332, 619, 239, 265, 462, 645], [564, 574, 201, 300, 667, 602], [760, 621, 239, 265, 871, 646], [980, 584, 222, 300, 1071, 613], [1183, 610, 239, 261, 1281, 639]];
const sec = $('#rub'), esc = $('#rubE'), capas = $('#rubC'), fondo = $('#rubF'), N = RUBROS.length;
capas.insertAdjacentHTML('beforeend', RUBROS.map((r, i) => { const [x, y, w, h, a, b] = POS[i]; return `<button class="tag" aria-label="Ver ${r.t}" style="left:${x / 16.72}%;top:${y / 9.41}%;width:${w / 16.72}%;height:${h / 9.41}%;transform-origin:${(a - x) / w * 100}% ${(b - y) / h * 100}%"><img src="t/tag-${i + 1}.webp" alt="" draggable="false"></button>`; }).join(''));
$('#rubT').innerHTML = RUBROS.map(r => `<article class="ru" style="--c:${r.c}"><h3>${r.t}</h3><p class="d">${r.d}</p><ul>${r.l.map((x, i) => `<li style="--n:${i}">${x}</li>`).join('')}</ul><p class="u">${r.u}</p></article>`).join('');
const tags = [...capas.querySelectorAll('.tag')].map((el, i) => ({ el, a: 0, v: 0, s: 1, f: i * 1.3 })), arts = [...document.querySelectorAll('.ru')];
arts.forEach(a => titulo(a.firstElementChild));
let act = -1, E = { w: 1, x: 0, y: 0 }, W = 1, H = 1, movil = false, pan = 0, yAnt = 0;
const tope = () => sec.getBoundingClientRect().top + scrollY;
export const mideRub = () => {
  W = innerWidth; H = innerHeight; movil = W <= 860;
  const w = movil ? Math.min(W * 1.75, (H - 150) * .95) : Math.min(W * .765, (H - 96) / .5628), h = w * .5628;
  E = { w, x: movil ? 0 : W - w * .925, y: movil ? 58 : (H - h) / 2 + 24 }; esc.style.width = w + 'px'; esc.style.height = h + 'px'; sec.style.setProperty('--ty', E.y + h + 'px');
};
tags.forEach((t, i) => {
  t.el.onclick = () => scrollTo({ top: tope() + (sec.offsetHeight - H) * (i + .45) / N, behavior: quieto ? 'auto' : 'smooth' });
  t.el.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') t.v += clamp(e.movementX, -30, 30) * -.09; });
});
export const rubros = (s, y, t, dt, qx, qy) => {
  const T = tope(), alto = sec.offsetHeight, vis = s > T - H * 1.1 && s < T + alto; if (!vis) { yAnt = y; return null; }
  const q = clamp((y - T) / (alto - H)), dentro = s > T - H * .45, i = Math.min(N - 1, Math.floor(q * N)), k = dentro ? i : -1;
  if (k !== act) {
    act = k; arts.forEach((a, j) => { a.classList.toggle('on', j === k); a.inert = j !== k; estado(a.firstElementChild, j === k ? 'in' : j < k ? 'sube' : 'abajo'); });
    tags.forEach((g, j) => { g.el.classList.toggle('on', j === k); g.el.setAttribute('aria-pressed', j === k); if (j === k) g.v += (j % 2 ? 1 : -1) * 62; else if (Math.abs(j - k) === 1) g.v += (j - k) * -16; });
    capas.classList.toggle('hay', k >= 0);
  }
  const vel = clamp(y - yAnt, -60, 60); yAnt = y;
  tags.forEach((g, j) => {
    if (quieto) { g.a = 0; g.s = j === act ? 1.14 : 1; } else { const viento = Math.sin(t * 1.15 + g.f) * 9; g.v += (-46 * g.a - 2.1 * g.v + viento - vel * 3.2 * (1 + (j % 3) * .25) - qx * 14) * dt; g.a = clamp(g.a + g.v * dt, -17, 17); g.s = mix(g.s, j === act ? 1.16 : .97, 1 - Math.exp(-dt * 7)); }
    g.el.style.transform = `rotate(${g.a.toFixed(2)}deg) scale(${g.s.toFixed(3)})`;
  });
  const ent = clamp((T - y) / H), foco = act < 0 ? .5 : POS[act][4] / 1672, meta = movil ? clamp(W / 2 - foco * E.w, W - E.w, 0) : E.x + (.5 - foco) * W * .02; pan = pan ? mix(pan, meta, quieto ? 1 : 1 - Math.exp(-dt * 4)) : meta;
  esc.style.transform = `translate3d(${pan.toFixed(1)}px,${(E.y + ent * H * .22).toFixed(1)}px,0)`;
  capas.style.transform = `translate3d(${(-qx * 22).toFixed(1)}px,0,0) scale(1.02)`; fondo.style.transform = `translate3d(${(qx * 12).toFixed(1)}px,${(-qy * 6).toFixed(1)}px,0) scale(1.06)`;
  return act < 0 ? null : RUBROS[act].c;
};
