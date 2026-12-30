import { T, entorno, camara, pieza, etiqueta } from './camara.js';
import { escenario } from './escenas.js';
import { titulo, estado, alVer, cambia, enciende, numero, alContar, cintas, mueveCintas, corre, textos } from './textos.js';
import { rubros, mideRub } from './rubros.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, suave = t => t * t * (3 - 2 * t);
let W = innerWidth, H = innerHeight, movil = W <= 860;

/* ================= Contenido (viene de datos.js) ================= */
const ETIS = [
  ['Neuromarketing Publicity Manager', 'Certificado de la Universidad Latina.'],
  ['Neuromarketing en Nueva York', 'XVI Simposio Internacional de Publicidad y Mercadeo, 40 horas, 2013.'],
  ['Diseño e ilustración', 'Conferencias taller de 2012 y 2013, y el congreso Llamado Creativo 2011.'],
  ['Imagen corporativa', 'Curso avanzado de diseño gráfico y campañas, 50 horas.'],
  ['Emprendimiento', 'Tres congresos entre 2011 y 2013. El primero, internacional, de 80 horas.'],
  ['Servicio y trabajo', 'Atención a clientes modelo Disney y foro Empretec de 40 horas, 2015.'],
  ['Habilidades supervisoras', 'Taller de seis sesiones con Truckslogic y Grupo Valor, 2017.']
];
$('#etis').innerHTML = ETIS.map(([t, d], i) => `<div class="eti ${i % 2 ? 'izq' : 'der'}"><b>${t}</b><p>${d}</p></div>`).join('');
const li = a => a.map(x => `<li>${x}</li>`).join(''), par = a => a.map(([n, r]) => `<li><b>${n}</b><span>${r}</span></li>`).join('');
const marca = (g, n) => g ? `<img class="lg${/boston/.test(g) ? ' cl' : /concejo/.test(g) ? ' cl al' : ''}" src="img/logo-${g}" alt="Logo de ${n}">` : '';
const panel = (t, c, f, l, x = '', g) => `<article class="et">${marca(g, t)}<h3>${t}</h3><p class="c">${c}</p><p class="f">${f}</p>${l ? `<ul>${li(l)}</ul>` : ''}${x}</article>`;
$('#pA').innerHTML = JOBS.map(j => panel(j.t, j.c, j.f, j.l.slice(0, 3), '', j.g)).join('');
$('#pB').innerHTML = panel('BRAINSTORM', 'Mi propio estudio', 'Desde 2024', ['Estrategia mensual, redes y Meta Ads', 'Branding, foto, video y eventos en vivo', 'Render 3D y diseño web'], '<a class="pill" href="https://brainstorm-pty.netlify.app/" target="_blank" rel="noopener">Ver la web de servicios</a>', 'brainstorm.png')
  + `<article class="et">${marca('praia.png', 'Praia Amador')}<h3>Praia Amador</h3><p class="g">17K a 47.7K</p><p class="c">seguidores en unos tres años</p><p class="f">Beach club en el Causeway</p><ul>${li(['Redes, web y pauta, con cerca de nueve campañas de Meta Ads al año', 'Siete fiestas temáticas anuales, organizadas de punta a punta'])}</ul></article>`
  + panel('Método FORESIGHT', 'Mi sistema para campañas', '90 días, tres luces', ['<b>Revelar</b>, días 1 a 30: que la marca se conozca', '<b>Demostrar</b>, días 31 a 60: confianza con casos', '<b>Convertir</b>, días 61 a 90: ofertas y pauta'])
  + panel('Boston International School', 'Coordinador de marketing y diseño gráfico', '2023', ['Campañas de admisión y posicionamiento', 'Anuncios, folletos y material institucional', 'Contenido para redes, web y eventos escolares'], '', 'boston.png');
$('#otras').innerHTML = par(OTRAS); $('#servs').innerHTML = par(SERVS);
$('#beh').innerHTML = BEH.map(([t, u]) => `<li><a href="${B + u}" target="_blank" rel="noopener">${t}</a></li>`).join('');
$('#rej').innerHTML = PROY.map((p, i) => `<a href="${p.u}" target="_blank" rel="noopener" aria-label="${p.t}, ver en Behance"><figure><img src="t/${p.i[0]}.webp" alt="" loading="lazy"></figure><b>${p.t}</b>${p.s}</a>`).join('');

$$('#log>div').forEach((e, i) => corre(e, LOGOS[i].map(([n, f, c]) => `<img class="${['', 'cl', 'cl al'][c || 0]}" src="img/logo-${f}" alt="${n}">`), i ? -.8 : .8));
$$('#fil>div').forEach((e, i) => corre(e, HAGO[i], i ? -1 : 1));

$('#mail').onclick = e => { const b = e.currentTarget, t = b.textContent; navigator.clipboard.writeText('jhonsonchacondesign@gmail.com').then(() => { b.textContent = 'Correo copiado'; setTimeout(() => b.textContent = t, 1800); }, () => {}); };

const nav = $('#nav'), mb = $('#mb');
mb.onclick = () => mb.setAttribute('aria-expanded', nav.classList.toggle('open'));
$$('.ln a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); }));

/* ================= Textos animados ================= */
const portadaT = titulo($('.ini h1')); $$('.rl .ro,.pane h2,.pane h3,.lst h3,.logs h3,.her h2,.todo h2,.beh h3,.con h2').forEach(alVer);
$$('.et h3,.esc .ro,.eti b,#cab h2').forEach(titulo); $$('.pane p,.con>p').forEach(enciende); $$('.cif dt').forEach(alContar);

/* ================= Escena 3D ================= */
await Promise.all([document.fonts.load('900 40px Fraunces'), document.fonts.load('600 40px Figtree')]).catch(() => {});
let R = null;
try { R = new T.WebGLRenderer({ canvas: $('#gl'), alpha: true, antialias: true, powerPreference: 'high-performance' }); } catch { document.body.classList.add('nogl'); }
const esc = new T.Scene(), ojo = new T.PerspectiveCamera(28, 1, .1, 80); ojo.position.z = 15;
let cam, U, base, escA, escB, tools = [], flot = [], sombra, orb;
if (R) {
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .92;
  esc.environment = entorno(R);
  const sol = new T.DirectionalLight(0xffffff, 2.2); sol.position.set(-5, 6, 8); const borde = new T.DirectionalLight(0xff2a2a, 2.6); borde.position.set(6, 2, -5); esc.add(sol, borde);
  base = new T.Group(); cam = camara(); U = cam.userData; base.add(cam); esc.add(base);
  const sc = document.createElement('canvas'); sc.width = sc.height = 256; const sx = sc.getContext('2d'), gr = sx.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(.5, 'rgba(0,0,0,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 256, 256);
  sombra = new T.Mesh(new T.PlaneGeometry(6, 1.1), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, depthWrite: false })); sombra.renderOrder = -1; esc.add(sombra);
  const cl = [['#ffffff', '#000000'], ['#bc0202', '#ffffff'], ['#132440', '#ffffff'], ['#d6a63a', '#000000'], ['#16476a', '#ffffff']];
  // Cuatro columnas, dos por lado: cada una sube a su ritmo y así las piezas no chocan
  flot = PIEZAS.map(([q, c], i) => { const r = pieza(q, ...cl[c]); Object.assign(r.userData, { k: i % 4, y: Math.floor(i / 4) * 1.5 + [0, .4, .85, 1.2][i % 4], a: i * 2.4, z: (i * 1.73 % 1.6) - .8 }); esc.add(r); return r; });
  orb = new T.Group(); esc.add(orb);
  TOOLS.forEach((c, k) => c.l.forEach(t => { const s = etiqueta(t, k % 2 === 0); s.userData.k = k; tools.push(s); orb.add(s); }));
  tools.forEach((s, i) => { const n = i % 3, m = Math.ceil((tools.length - n) / 3); Object.assign(s.userData, { r: 2.75 + n * .95, a: Math.floor(i / 3) / m * Math.PI * 2 + n * .7, t: [.32, -.22, .1][n], h: 0 }); });
  [0, 1, 2].forEach(n => { const c = new T.Mesh(new T.TorusGeometry(2.75 + n * .95, .009, 8, 160), new T.MeshBasicMaterial({ color: 0xff0000, transparent: true, opacity: .5 })); c.userData.aro = n; c.rotation.x = Math.PI / 2 + [.32, -.22, .1][n]; orb.add(c); });
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = 5; sol.shadow.bias = -.0006; sol.shadow.normalBias = .03; Object.assign(sol.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: .1, far: 30 });
  escA = escenario('empresas'); escB = escenario('servicios'); esc.add(escA, escB);
}
const caras = R ? ['r1', 'r2', 'r3'].map(n => { const t = new T.TextureLoader().load(`t/${n}.webp`); t.colorSpace = T.SRGBColorSpace; return t; }) : [];

/* ================= Guion: posturas de la cámara según el scroll ================= */
// x,y,s posición y tamaño · rx,ry,rz giro · e desarme · a diafragma · o órbita · f fotos · r piezas flotando · h sombra · bg color de fondo · l luz de ventana
const N = { x: 0, y: 0, s: 1, rx: 0, ry: 0, rz: 0, e: 0, a: 0, o: 0, p: 0, r: 0, h: 0, l: 1, bg: '#d6a63a' };
const OSC = '#000000', TIE = '#830000', MAR = '#16476a', ARE = '#132440';
const guion = m => {
  const p = $$('.pane'), L = m ? { x: 0, y: 1.75, s: .98 } : { x: 3.05, y: 0, s: 2.05 };
  return [
    ['#inicio', 0, { y: -7, s: 1, rx: .5, ry: -1.6, r: 1, bg: OSC, l: .15 }],
    ['#inicio', .55, { y: -6.4, s: 1.2, rx: .5, ry: -1.6, r: 1, bg: OSC, l: .15 }],
    ['#inicio', 1, { x: m ? 0 : 1.6, y: m ? -3.4 : -3.2, s: m ? 1 : 1.9, rx: .4, ry: -1.1, r: .6, bg: OSC, l: .1 }],
    [p[0], .22, { ...L, ry: -.12, a: 0, bg: OSC, l: .1 }], [p[0], .5, { ...L, a: 1, bg: OSC, l: .1 }], [p[0], .85, { ...L, a: 1, rz: .03, bg: OSC, l: .1 }],
    [p[1], .08, { ...L, a: 0, bg: OSC, l: .1 }], [p[1], .4, { ...L, a: 1, bg: OSC, l: .1 }], [p[1], .85, { ...L, a: 1, rz: -.03, bg: OSC, l: .1 }],
    [p[2], .08, { ...L, a: 0, bg: OSC, l: .1 }], [p[2], .4, { ...L, a: 1, bg: OSC, l: .1 }], [p[2], .8, { ...L, a: 1, bg: OSC, l: .1 }],
    ['#estudios', .02, { x: m ? 0 : 1.9, y: m ? 1.3 : .2, s: m ? .66 : 1.05, rx: .55, ry: -.35, bg: MAR, l: .22 }],
    ['#estudios', .12, { x: m ? 0 : .6, y: m ? 1.5 : .8, s: m ? .62 : .95, rx: 1.2, ry: 0, rz: -.06, e: .12, bg: MAR, l: .22 }],
    ['#estudios', .24, { x: m ? -.95 : 0, y: m ? 2.1 : 1.7, s: m ? .56 : .92, rx: 1.24, rz: -.04, e: m ? 1.8 : 1, bg: MAR, l: .22 }],
    ['#estudios', .92, { x: m ? -.95 : 0, y: m ? 8.6 : 8.6, s: m ? .56 : .92, rx: 1.24, rz: .05, e: m ? 1.8 : 1, bg: ARE, l: .2 }],
    ['#rA', 0, { x: 0, y: 8.5, s: .8, ry: .6, bg: TIE, l: .25 }], ['#rA', 1, { y: 8.5, s: .8, bg: TIE, l: .25 }],
    ['#rB', 0, { y: 8.5, s: .8, bg: '#132440', l: .2 }], ['#rB', 1, { y: 8.5, s: .8, bg: '#132440', l: .2 }],
    ['.lst', .5, { y: 7, s: .8, ry: Math.PI, bg: '#132440', l: .2 }],
    ['.fil', .2, { y: 7, s: .8, ry: Math.PI, bg: '#132440', l: .2 }],
    ['#orbita', 0, { y: m ? .3 : -.1, s: m ? .52 : .95, rx: .2, ry: Math.PI * 2 - .75, o: 1, bg: '#000000', l: .1 }],
    ['#orbita', 1, { y: m ? .3 : -.1, s: m ? .52 : .95, rx: .2, ry: Math.PI * 2 + .75, o: 1, bg: '#000000', l: .1 }],
    ['#rub', 0, { y: 8, s: .8, ry: Math.PI * 2 + .4, bg: '#000000', l: .1 }], ['#rub', 1, { y: 8, s: .8, ry: Math.PI * 2, bg: '#000000', l: .1 }],
    ['#portfolio', 0, { y: m ? -2.35 : -2.7, s: m ? 1.3 : 1.42, ry: Math.PI * 2, p: 0, a: .3 }],
    ['#portfolio', .06, { y: m ? -2.35 : -2.7, s: m ? 1.3 : 1.42, ry: Math.PI * 2, p: 1, a: .75 }],
    ['#portfolio', 1, { y: m ? -2.35 : -2.7, s: m ? 1.3 : 1.42, ry: Math.PI * 2, p: 1, a: .75 }],
    ['.todo', .1, { y: -6, s: 1, ry: Math.PI * 2, bg: '#132440', l: .1 }],
    ['.todo', .9, { y: -6, s: m ? .8 : 1.3, ry: Math.PI * 2 + .6, rx: .3, bg: OSC, l: .1 }],
    ['#contacto', 0, { y: m ? -2.1 : -2.75, s: m ? .8 : 1.3, rx: .34, ry: Math.PI * 2 + .42, rz: -.04, a: .5, r: .8, bg: OSC, l: .15 }],
    ['#contacto', 1, { y: m ? -1.2 : -1.35, s: m ? .8 : 1.3, rx: .3, ry: Math.PI * 2 - .3, a: .5, r: .8, bg: OSC, l: .15 }]
  ].map(([q, f, v]) => { const c = { ...N, ...v }; c.bg = new T.Color(c.bg); return { el: typeof q === 'string' ? $(q) : q, f, v: c }; });
};
let K = [], tonos = [], tramos = [], FO = { w: 1, x: 0, y: 0 };
const tope = e => e.getBoundingClientRect().top + scrollY;
const pals = $$('.pal').map(el => ({ el, q: $(el.dataset.q) }));
const mide = () => {
  W = innerWidth; H = innerHeight; movil = W <= 860;
  $('#rA').style.height = $('#rB').style.height = H * 5.6 + 'px';
  if (R) { R.setPixelRatio(Math.min(devicePixelRatio, movil ? 1.6 : 1.75)); R.setSize(W, H, false); }
  ojo.aspect = W / H; ojo.updateProjectionMatrix();
  // La foto cubre la pantalla con el rey y el rostro siempre a la vista
  { const w = movil ? Math.max(W, H * .53 / .5628) : Math.max(W, H / .7), h = w * .5628; FO = { w, x: clamp(W / 2 - w * .467, W - w, 0), y: movil ? H * .125 : Math.max(H - h, 64) }; $('#yo').style.width = $('#muro img').style.width = w + 'px'; $('#yo').style.height = h + 'px'; $('#muro img').style.height = w * .7183 + 'px'; $('#foto').style.setProperty('--fb', Math.min(H, FO.y + h) + 'px'); }
  mideRub(); K = guion(movil); K.forEach(k => { const h = k.el.offsetHeight; k.y = tope(k.el) + k.f * (h > H * 1.4 || k.f > 0 && !k.el.classList.contains('pane') ? Math.max(h - H, 0) : h) - (k.el.classList.contains('pane') ? H * .5 : 0); });
  tramos = $$('[data-osc]').map(e => [tope(e), +e.dataset.osc]);
  tonos = [['#inicio', '#bc0202'], ['#estudios', '#d6a63a'], ['#rA', '#ff0000'], ['#rB', '#16476a'], ['#herramientas', '#bc0202'], ['.todo', '#16476a'], ['#contacto', '#bc0202']].map(([q, c]) => [tope($(q)), c]);
  pals.forEach(p => { p.t = tope(p.q); p.h = p.q.offsetHeight; p.el._f = null; });
};
mide(); addEventListener('resize', () => { if (innerWidth !== W || Math.abs(innerHeight - H) > 120) mide(); }); addEventListener('load', mide);

const est = { ...N, bg: new T.Color(N.bg) };
const lee = y => {
  let i = 0; while (i < K.length - 2 && y >= K[i + 1].y) i++;
  const a = K[i], b = K[i + 1], t = suave(clamp((y - a.y) / Math.max(1, b.y - a.y)));
  for (const k in N) if (k === 'bg') est.bg.copy(a.v.bg).lerp(b.v.bg, t); else est[k] = mix(a.v[k], b.v[k], t);
};

/* ================= Interacción ================= */
let px = 0, py = 0, qx = 0, qy = 0; addEventListener('pointermove', e => { px = e.clientX / W - .5; py = e.clientY / H - .5; }, { passive: true });
let cat = -1;
$('#cats').innerHTML = TOOLS.map(c => `<button aria-pressed="false">${c.c}</button>`).join('');
const uso0 = $('#uso').textContent;
$$('#cats button').forEach((b, i) => b.onclick = () => { cat = cat === i ? -1 : i; $$('#cats button').forEach((x, k) => x.setAttribute('aria-pressed', k === cat)); $('#uso').textContent = cat < 0 ? uso0 : `${TOOLS[cat].l.join(', ')}. ${TOOLS[cat].u}`; });
const por = $('#portfolio'), F0 = .09, F1 = .97, NP = PROY.length; let act = -1;
const irA = (i, b = 'smooth') => scrollTo({ top: tope(por) + (por.offsetHeight - H) * mix(F0, F1, clamp(i, 0, NP - 1) / (NP - 1)), behavior: quieto ? 'auto' : b });
const PORT = ['ancestra-01', 'modelo-01', 'alcahueta-01', 'bebe-01', 'bodyb-01', 'stands-05', 'mundialistas-03', 'joyeria-03', 'rrss-01', 'bac-07', 'gastro-04', 'lazotea-02', 'boutique-03', 'fathers-cover'];
const rueda = $('#rueda'); rueda.innerHTML = PROY.map((p, i) => `<a href="${p.u}" target="_blank" rel="noopener" draggable="false" aria-label="${p.t}, ver en Behance"><img src="t/p-${PORT[i]}.webp" alt="" draggable="false"></a>`).join('');
const naipes = $$('a', rueda); let arr = null, movio = 0;
rueda.addEventListener('pointerdown', e => { arr = { x: e.clientX, i: act }; movio = 0; });
addEventListener('pointermove', e => { if (!arr || e.pointerType === 'touch') return; const d = e.clientX - arr.x; movio = Math.max(movio, Math.abs(d)); if (movio > 6) { rueda.classList.add('dr'); irA(arr.i - d / (H * .2), 'instant'); } });
addEventListener('pointerup', () => { if (arr && movio > 6) irA(act); arr = null; rueda.classList.remove('dr'); });
naipes.forEach((b, i) => { b.onclick = e => { if (movio > 6) e.preventDefault(); }; b.onfocus = () => { if (b.matches(':focus-visible')) irA(i); }; });
$('#pa').onclick = () => irA(act - 1); $('#pn').onclick = () => irA(act + 1);
const onda = $('#onda'); onda.innerHTML = [...'Portfolio'].map(l => `<span aria-hidden="true">${l}</span>`).join(''); const letras = $$('span', onda);
const flash = $('#flash'); let disparo = false;

/* ================= Portada: la foto en capas ================= */
const yo = $('#yo'), muro = $('#muro'), muroI = $('img', muro), fotoP = $('#foto'); let lx = .62, ly = .3;
const portada = (s, t) => {
  const q = clamp(y / (H * .7)), dx = qx + Math.sin(t * .35) * .16, dy = qy + Math.cos(t * .28) * .12, fuera = Math.max(0, s - H * .7);
  yo.style.transform = `translate3d(${(FO.x - dx * FO.w * .026).toFixed(1)}px,${(FO.y - dy * FO.w * .012).toFixed(1)}px,0) scale(${(1.035 + q * .2).toFixed(4)})`;
  muroI.style.transform = `translate3d(${(FO.x - dx * FO.w * .008).toFixed(1)}px,${(FO.y - FO.w * .1555 - dy * FO.w * .004).toFixed(1)}px,0) scale(${(1.035 + q * .05).toFixed(4)})`;
  muro.style.transform = `translateY(${(-fuera).toFixed(1)}px)`;
  lx = mix(lx, px || py ? px + .5 : .62 + Math.sin(t * .5) * .2, .06); ly = mix(ly, px || py ? py + .5 : .3, .06);
  for (const e of [muro, fotoP]) { e.style.setProperty('--mx', (lx * 100).toFixed(1) + '%'); e.style.setProperty('--my', (ly * 100).toFixed(1) + '%'); }
  estado(portadaT, q > .72 ? 'sube' : 'in');
};

/* ================= Bucle ================= */
let y = scrollY; const etis = $$('.eti'), cab = $('#cab'), bg = $('#bg'), v3 = new T.Vector3(), enlaces = $$('.ln a'); let t0 = 0, cara = -1;
const obras = [['#rA', '#pA'], ['#rB', '#pB']].map(([a, b]) => ({ a: $(a), ro: $('.ro', $(a)), p: $$('.et', $(b)) }));
const cuadro = ms => {
  const dt = Math.min(.05, (ms - t0) / 1000 || .016), t = quieto ? 0 : ms / 1000; t0 = ms;
  const s = scrollY; y = quieto || Math.abs(s - y) > H * 3 ? s : mix(y, s, 1 - Math.exp(-dt * 7));
  lee(y); qx += (px - qx) * .05; qy += (py - qy) * .05;
  bg.style.background = '#' + est.bg.getHexString(); bg.style.setProperty('--luz', est.l.toFixed(2));
  let tonoS = '#bc0202'; for (const [a, b] of tonos) if (s + H * .5 >= a) tonoS = b;
  let o = 0; for (const [a, b] of tramos) if (s + 40 >= a) o = b; nav.classList.toggle('osc', !!o);
  let en = ''; enlaces.forEach(a => { if (s + H * .5 >= tope($(a.hash))) en = a; }); enlaces.forEach(a => a.classList.toggle('on', a === en));

  for (const p of pals) { const q = clamp((s - p.t + H * .75) / (H * .7)) * clamp((p.t + p.h - s - H * .35) / (H * .6)), op = q * ({ '#estudios': .34, '#contacto': .2 }[p.el.dataset.q] || .24); p.el.style.opacity = op.toFixed(3); p.el.style.visibility = op > 0 ? 'visible' : 'hidden'; if (op > 0) { if (!p.el._f) cintas(p.el, H); mueveCintas(p.el, t, y); } }
  textos(t, y, H); const tonoR = rubros(s, y, t, dt, qx, qy);
  // Portada
  const enP = s < H * 1.75; muro.style.visibility = enP ? 'visible' : 'hidden'; if (enP) portada(s, t);

  // Escenarios: cada tramo gira un cuarto de vuelta y se queda quieto un rato
  obras.forEach(b => { const T0 = tope(b.a), q = clamp((y - T0) / (b.a.offsetHeight - H)) * 3.999 , i = Math.floor(q), fr = q - i; b.g = i >= 3 ? 3 : i + suave(clamp((fr - .66) / .34)); b.v = clamp(1.15 - Math.max(T0 - y, y - T0 - (b.a.offsetHeight - H)) / H * 1.25); estado(b.ro, b.v > .55 ? 'in' : y < T0 ? 'abajo' : 'sube'); b.p.forEach((e, k) => { const o = clamp(1 - Math.abs(b.g - k) * 3.4); e.style.opacity = o.toFixed(2); e.style.visibility = o > .01 ? 'visible' : 'hidden'; const den = b.v > .55 && Math.abs(b.g - k) < .22; e.classList.toggle('den', den); estado($('h3', e), den ? 'in' : k < b.g ? 'sube' : 'abajo'); const g = $('.g', e); if (g) { if (den) numero(g, 17); else g._n = 0; } e.style.transform = movil ? `translateY(${((k - b.g) * 60).toFixed(1)}px)` : `translateY(calc(-50% + ${((k - b.g) * 120).toFixed(1)}px))`; }); });

  // Portfolio: abanico sobre el lente
  const pq = clamp((y - tope(por)) / (por.offsetHeight - H)), giro = clamp((pq - F0) / (F1 - F0)) * (NP - 1), nn = Math.round(giro);
  if (nn !== act) { act = nn; cambia($('#pt'), PROY[nn].t); $('#ps').textContent = PROY[nn].s; $('#pv').href = PROY[nn].u; }
  const cerca = y > tope(por) - H && y < tope(por) + por.offsetHeight;
  if (cerca) {
    const paso = movil ? 25 : 24;
    naipes.forEach((b, i) => { let d = i - giro; d = ((d + NP / 2) % NP + NP) % NP - NP / 2; const e = 1 - Math.pow(1 - clamp(est.p * 1.5 - Math.abs(d) * .08), 3), ang = d * paso * mix(.2, 1, e), v = Math.abs(d) < 4.6; b.style.visibility = v && e > .01 ? 'visible' : 'hidden'; b.style.transform = `rotate(${ang.toFixed(2)}deg) translateY(calc(${(-54 * e).toFixed(2)}*var(--u))) scale(${(mix(.3, 1, e) * (1 + .1 * clamp(1 - Math.abs(d)))).toFixed(3)})`; b.style.zIndex = 50 - Math.round(Math.abs(d) * 4); });
    letras.forEach((l, i) => { const w = Math.sin(t * 1.7 - i * .62 + giro * .8); l.style.transform = `translateY(${(w * 7).toFixed(1)}%) scaleY(${(1 + w * .16).toFixed(3)}) skewY(${(Math.cos(t * 1.7 - i * .62 + giro * .8) * -5).toFixed(2)}deg)`; });
  }
  const enPor = est.p > .4 && cerca; bg.style.setProperty('--tono', enPor ? PROY[act].c : tonoR || tonoS); bg.style.setProperty('--brillo', (enPor ? .5 : clamp(.62 - est.l * .8)).toFixed(2));
  const ya = est.p > .15 && cerca; if (ya && !disparo && !quieto) flash.animate({ opacity: [0, .95, 0] }, { duration: 650, easing: 'ease-out' }); disparo = ya;

  if (R) {
    const flota = Math.sin(t * .9) * .05;
    base.position.set(est.x, est.y + flota, 0); base.scale.setScalar(est.s);
    cam.rotation.set(est.rx + qy * .22, est.ry + qx * .4, est.rz + Math.sin(t * .6) * .012);
    U.desarma(est.e); U.abre(est.a); U.d1.rotation.y = y * .002; U.d2.rotation.y = -y * .0016; U.piezas[3].rotation.z = cerca ? -giro * .42 : y * .0012; U.piezas[4].rotation.z = cerca ? giro * .3 : -y * .0008; U.piezas[6].rotation.z = cerca ? -giro * .42 : 0;
    const enBio = est.a > .02 && y < tope($('#estudios')) - H * .3, c = enBio ? clamp(Math.round((y + H * .5 - tope($$('.pane')[0])) / $$('.pane')[0].offsetHeight - .55), 0, 2) : -1;
    if (c !== cara) { cara = c; const m = U.retrato.material; m.map = c < 0 ? null : caras[c]; m.color.set(c < 0 ? 0x000000 : 0xffffff); m.needsUpdate = true; }
    U.led.material.emissiveIntensity = 1 + Math.sin(t * 3);
    base.visible = Math.abs(est.y) < 5.6 || est.e > 0;
    [escA, escB].forEach((g, i) => { const b = obras[i]; g.visible = b.v > .01; if (!g.visible) return; g.position.set(movil ? 0 : 2.4, (movil ? .75 : -1.36) - (1 - suave(clamp(b.v))) * 5, 0); g.scale.setScalar(movil ? .46 : .9); g.rotation.x = .3 + qy * .08; g.userData.gira(b.g, t, qx); });
    sombra.visible = est.h > .01; sombra.material.opacity = est.h; sombra.position.set(est.x, est.y - est.s * 1.42, -.4); sombra.scale.setScalar(est.s);

    // Piezas: suben despacio en la portada y el contacto; se encogen al pasar por detrás de un texto
    if (est.r > .02) {
      const alto = 15 * Math.tan(14 * Math.PI / 180), medio = alto * W / H, zonas = (y < H * 1.6 ? ['.ini h1'] : ['.con h2', '.con>p', '.con .bt', '.con footer']).map(q => $(q).getBoundingClientRect()).filter(r => r.width);
      flot.forEach((r, i) => {
        const u = r.userData, lado = u.k % 2 ? 1 : -1, fuera = u.k < 2, esc1 = movil ? (u.w > 1.45 ? .46 : .58) : 1.12, lim = medio - u.w * esc1 / 2 - .08; r.visible = true;
        const x = lado * Math.min(lim, movil ? medio * (fuera ? .76 : .34) : mix(1.75, medio, fuera ? .76 : .3)) + Math.sin(t * .3 + u.a) * .1, V = 9; let yy = u.y + t * (fuera ? .13 : .2) + y * (fuera ? .0035 : .005); yy = (yy % V + V) % V - V / 2;
        const sx = (x / medio + 1) * W / 2, sy = (1 - yy / alto) * H / 2, mw = u.w / medio * W / 4 + 14; let k = clamp((sy - (movil ? 44 : 62)) / (movil ? 34 : 60)); for (const q of zonas) { const dx = Math.max(q.left - sx - mw, sx - mw - q.right, 0), dy = Math.max(q.top - sy, sy - q.bottom, 0); k = Math.min(k, clamp((Math.hypot(dx, dy) - 26) / 60)); }
        u.s = mix(u.s ?? k, k, .12); r.position.set(x + qx * u.z * .8, yy - qy * u.z * .5, u.z);
        r.rotation.set(Math.sin(t * .7 + u.a) * .22 - qy * .5, Math.sin(t * .55 + u.a * 1.7) * .42 + qx * .9, Math.sin(t * .4 + u.a) * .16); r.scale.setScalar(Math.max(.001, u.s * clamp(est.r * 1.4) * esc1 * clamp((V / 2 - Math.abs(yy)) * 2)));
      });
    } else flot.forEach(r => r.visible = false);

    // Herramientas
    orb.visible = est.o > .01; if (orb.visible) { orb.position.copy(base.position); orb.scale.setScalar(est.o * (movil ? .5 : 1)); tools.forEach(p => { const u = p.userData, a = u.a + t * .1 + y * .0011 * (u.r > 3.5 ? -1 : 1); const si = Math.sin(a), co = Math.cos(a) * u.r; u.h += ((cat < 0 ? 0 : u.k === cat ? 1 : -1) - u.h) * .1; p.position.set(si * u.r, -Math.sin(u.t) * co, Math.cos(u.t) * co); const fr = .78 + co / u.r * .2, z = fr * (1 + u.h * (u.h > 0 ? .55 : .25)) * (movil ? 1.5 : 1); p.scale.set(u.p[0] * z, u.p[1] * z, 1); p.material.opacity = clamp((.72 + co / u.r * .28) * (1 + Math.min(0, u.h) * .8) + Math.max(0, u.h) * .4); }); }

    // Etiquetas de estudios
    const activo = est.e > .02; cab.style.opacity = clamp(1 - est.e * 3).toFixed(2); cab.style.visibility = est.e > .4 ? 'hidden' : 'visible'; estado(cab.firstElementChild, est.e > .25 ? 'sube' : y > tope($('#estudios')) - H * .45 ? 'in' : 'abajo');
    cam.updateWorldMatrix(true, true);
    etis.forEach((el, i) => { if (!activo) { el.style.opacity = 0; return; } U.piezas[i].getWorldPosition(v3).project(ojo); const cy = (.5 - v3.y / 2) * H, cx = (v3.x / 2 + .5) * W, op = clamp(est.e * 2 - 1) * clamp(1.7 - Math.abs(cy / H - .5) * 4.4); el.style.opacity = op.toFixed(2); estado(el.firstElementChild, op > .25 ? 'in' : cy > H / 2 ? 'abajo' : 'sube'); const rad = est.s * .98 / (2 * 15 * Math.tan(14 * Math.PI / 180)) * H, sep = Math.min(W * .06, 96) + 26; el.style.transform = `translate(${(movil ? cx + rad + 26 : i % 2 ? cx - rad - sep - el.offsetWidth : cx + rad + sep).toFixed(1)}px,${(cy - 26).toFixed(1)}px)`; });
    R.render(esc, ojo);
  } else { estado(cab.firstElementChild, 'in'); etis.forEach(e => { e.style.cssText = 'opacity:1;position:relative'; estado(e.firstElementChild, 'in'); }); };
  requestAnimationFrame(cuadro);
};
requestAnimationFrame(cuadro);
window.__listo = true;
