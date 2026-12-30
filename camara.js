// La cámara 3D y todo lo que la rodea: piezas flotantes y herramientas en órbita.
import * as T from './lib/three.module.min.js';
import { RoundedBoxGeometry } from './lib/RoundedBoxGeometry.js';
import { estampa, PROP } from './logo.js';

const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };

export const entorno = r => {
  const s = new T.Scene(), g = new T.BoxGeometry();
  const caja = (c, k, x, y, z, a, b, d) => { const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.scale.set(a, b, d); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(30), new T.MeshBasicMaterial({ color: 0x12161d, side: T.BackSide })));
  caja('#ffffff', 13, -8, 6, 6, 5, 9, .1); caja('#dfe8ee', 9, 10, 3, 2, 2.2, 12, .1); caja('#ffffff', 9, 0, 13, 0, 9, 5, .1);
  caja('#d6a63a', 5, 2, -9, 7, 12, 2, .1); caja('#ffffff', 7, 4, 5, 13, 1.2, 6, .1); caja('#ff0000', 5, -9, -3, -8, 3, 8, .1);
  const p = new T.PMREMGenerator(r), e = p.fromScene(s, .025).texture; p.dispose(); return e;
};

export const camara = () => {
  const G = new T.Group();
  const cuero = lienzo(512, 512, (c, w, h) => { c.fillStyle = '#777'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { const x = Math.random() * w, y = Math.random() * h, r = 2 + Math.random() * 4; c.fillStyle = `rgba(${Math.random() > .5 ? '255,255,255' : '0,0,0'},.16)`; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } });
  cuero.wrapS = cuero.wrapT = T.RepeatWrapping; cuero.repeat.set(1.4, .9); cuero.colorSpace = T.NoColorSpace;
  const M = {
    piel: new T.MeshStandardMaterial({ color: 0x0b0b0e, roughness: .62, metalness: .05, bumpMap: cuero, bumpScale: 2.4 }),
    cobre: new T.MeshStandardMaterial({ color: 0xbc0202, roughness: .24, metalness: 1 }),
    champ: new T.MeshStandardMaterial({ color: 0xd5dae0, roughness: .3, metalness: 1 }),
    negro: new T.MeshStandardMaterial({ color: 0x0d0e12, roughness: .36, metalness: .75 }),
    mate: new T.MeshStandardMaterial({ color: 0x0c0806, roughness: .9 }),
    vidrio: new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: .02, metalness: 0, transparent: true, opacity: .05, clearcoat: 1, clearcoatRoughness: .02, iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessRange: [180, 420], envMapIntensity: .55, side: T.FrontSide, depthWrite: false })
  };
  const malla = (g, m, p) => { const o = new T.Mesh(g, m); p && o.position.set(...p); return o; };
  // Anillo con bisel, eje Z
  const anillo = (R, r, L, m, b = .025, seg = 96) => { const v = (x, y) => new T.Vector2(x, y); const g = new T.LatheGeometry([v(r, -L / 2), v(R - b, -L / 2), v(R, -L / 2 + b), v(R, L / 2 - b), v(R - b, L / 2), v(r + b, L / 2), v(r, L / 2 - b), v(r, -L / 2)], seg); g.rotateX(Math.PI / 2); return new T.Mesh(g.toNonIndexed(), m).geometry.computeVertexNormals() || new T.Mesh((() => { const q = g.toNonIndexed(); q.computeVertexNormals(); return suaviza(q); })(), m); };
  // Normales suaves alrededor del eje, duras en los biseles
  const suaviza = q => { const p = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), l = Math.hypot(x, y) || 1, nx = n.getX(i), ny = n.getY(i), nz = n.getZ(i), s = Math.sign(nx * x + ny * y) || 1, k = Math.hypot(nx, ny); n.setXYZ(i, x / l * k * s, y / l * k * s, nz); } return q; };
  const moleteado = (R, L, n, m, prof = .03) => { const f = new T.Shape(); for (let i = 0; i < n; i++) for (const [d, q] of [[0, 0], [.28, 1], [.62, 1], [.9, 0]]) { const a = (i + d) / n * Math.PI * 2, r = R - prof + q * prof; f[i || d ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const h = new T.Path(); h.absarc(0, 0, R * .84, 0, 7, true); f.holes.push(h); const g = new T.ExtrudeGeometry(f, { depth: L, bevelEnabled: false, curveSegments: 48 }); g.translate(0, 0, -L / 2); return new T.Mesh(g, m); };
  const cristal = (R, k) => { const pts = []; for (let i = 0; i <= 14; i++) { const x = i / 14 * R; pts.push(new T.Vector2(x, k * (1 - (x / R) ** 2))); } for (let i = 14; i >= 0; i--) { const x = i / 14 * R; pts.push(new T.Vector2(x, -.03 - k * .5 * (1 - (x / R) ** 2))); } const g = new T.LatheGeometry(pts, 72); g.rotateX(Math.PI / 2); const o = new T.Mesh(g, M.vidrio); o.renderOrder = 3; return o; };
  const cil = (r, h, m, s = 64) => new T.Mesh(new T.CylinderGeometry(r, r, h, s), m);

  /* --- Cuerpo --- */
  const cuerpo = new T.Group(), arriba = new T.Group(), abajo = new T.Group(), atras = new T.Group(), dentro = new T.Group(); G.add(cuerpo, arriba, abajo, atras, dentro);
  cuerpo.add(malla(new RoundedBoxGeometry(3.5, 1.62, .78, 6, .2), M.piel));
  const puno = malla(new RoundedBoxGeometry(.52, 1.56, .5, 6, .2), M.piel, [-1.42, 0, .34]); cuerpo.add(puno);
  cuerpo.add(malla(new RoundedBoxGeometry(3.42, .035, .8, 3, .015), M.cobre, [0, .8, 0]), malla(new RoundedBoxGeometry(3.42, .035, .8, 3, .015), M.cobre, [0, -.8, 0]));
  const placa = anillo(.98, .5, .1, M.champ); placa.position.z = .42; cuerpo.add(placa);
  abajo.add(malla(new RoundedBoxGeometry(3.52, .2, .84, 6, .09), M.champ, [0, -.92, 0]));
  atras.add(malla(new RoundedBoxGeometry(3.3, 1.5, .1, 4, .05), M.negro, [0, 0, -.42]), malla(new RoundedBoxGeometry(1.7, 1.1, .03, 3, .015), new T.MeshPhysicalMaterial({ color: 0x0b0705, roughness: .08, clearcoat: 1 }), [.2, 0, -.48]));
  arriba.add(malla(new RoundedBoxGeometry(3.52, .34, .84, 6, .11), M.champ, [0, .98, 0]));
  const sh = new T.Shape(); sh.moveTo(-.64, 0); sh.lineTo(-.4, .42); sh.lineTo(.4, .42); sh.lineTo(.64, 0);
  const pr = new T.ExtrudeGeometry(sh, { depth: .72, bevelEnabled: true, bevelSize: .05, bevelThickness: .06, bevelSegments: 5 }); pr.translate(0, 1.1, -.32); arriba.add(new T.Mesh(pr, M.champ));
  // Logo grabado en el prisma, en la empuñadura, en el cuerpo y en la pantalla de atrás
  const sello = (que, w, col, met = 0) => { const h = w / PROP[que], t = lienzo(1024, Math.round(1024 / PROP[que]), (x, a, b) => estampa(x, que, a / 2, b / 2, b * .97, col)); return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, transparent: true, roughness: .35, metalness: met })); };
  const pon = (g, o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; g.add(o); };
  pon(arriba, sello('jc', .86, '#000000'), 0, 1.325, .468); pon(cuerpo, sello('escudo', .3, '#ffffff', .55), -1.42, 0, .596); pon(cuerpo, sello('jc', .62, '#ffffff', .55), 1.33, -.63, .397);
  pon(atras, sello('jc', 1.4, '#ffffff'), .2, 0, -.5, Math.PI);
  arriba.add(malla(new RoundedBoxGeometry(.34, .05, .34, 2, .02), M.negro, [0, 1.6, 0]));
  const dial = (x, r, h, n) => { const g = new T.Group(), a = moleteado(r, h, n, M.negro, .018); a.rotation.x = -Math.PI / 2; const t = cil(r * .84, .02, M.champ); t.position.y = h / 2; g.add(a, t, malla(new T.BoxGeometry(.016, .01, r * .5), M.negro, [0, h / 2 + .013, r * .4])); g.position.set(x, 1.15 + h / 2, 0); arriba.add(g); return g; };
  const d1 = dial(1.04, .26, .16, 42), d2 = dial(-1.02, .25, .2, 42);
  const b1 = cil(.1, .12, M.cobre); b1.position.set(-1.5, 1.2, .12); const b2 = cil(.15, .05, M.negro); b2.position.set(-1.5, 1.17, .12); arriba.add(b1, b2);
  const led = malla(new T.SphereGeometry(.045, 24, 24), new T.MeshStandardMaterial({ color: 0xff0000, emissive: 0xff0000, emissiveIntensity: .8 }), [1.3, .55, .4]); cuerpo.add(led);
  [-1, 1].forEach(s => { const a = new T.Mesh(new T.TorusGeometry(.09, .022, 12, 32), M.cobre); a.position.set(s * 1.83, .72, 0); a.rotation.y = Math.PI / 2; cuerpo.add(a); });
  // Engranajes que se ven al desarmar
  [[.9, .5, .3], [.3, .55, .2], [-.4, .5, .26], [-1, .45, .18]].forEach(([x, y, r]) => { const e = moleteado(r, .06, 24, M.cobre, .04); e.rotation.x = -Math.PI / 2; e.position.set(x, .84, 0); dentro.add(e); });

  /* --- Lente, de atrás hacia adelante. Cada pieza sabe cuánto viaja al desarmarse --- */
  const lente = new T.Group(); G.add(lente); const piezas = [];
  const pone = (o, z, k) => { o.position.z = z; o.userData = { z, k }; lente.add(o); piezas.push(o); return o; };
  const junta = (...a) => { const g = new T.Group(); g.add(...a); return g; };
  pone(junta(anillo(.88, .6, .1, M.cobre), cristal(.6, .08)), .5, .6);
  // Diafragma
  const dia = new T.Group(), aro = anillo(.8, .6, .16, M.negro); dia.add(aro);
  const hojas = [], NS = 28; // cada hoja es un segmento de círculo que se retira al abrir
  const hm = new T.MeshStandardMaterial({ color: 0x2a2d33, roughness: .38, metalness: .85, side: T.DoubleSide });
  for (let i = 0; i < 9; i++) { const p = new T.Group(); const hg = new T.BufferGeometry().setFromPoints(Array.from({ length: NS + 1 }, () => new T.Vector3())), h = new T.Mesh(hg, hm); hg.setIndex(Array.from({ length: NS - 1 }, (_, k) => [0, k + 1, k + 2]).flat()); hg.setAttribute('normal', new T.Float32BufferAttribute(Array.from({ length: NS + 1 }, () => [Math.cos(i * .7) * .3, Math.sin(i * .7) * .3, .9]).flat(), 3)); h.frustumCulled = false; p.rotation.z = i / 9 * Math.PI * 2; h.position.z = i * .004; p.add(h); dia.add(p); hojas.push(h); }
  const retrato = new T.Mesh(new T.CircleGeometry(.6, 72), new T.MeshBasicMaterial({ color: 0x080504, toneMapped: false })); retrato.position.z = -.06; dia.add(retrato);
  pone(dia, .72, 1.75);
  pone(junta(anillo(.76, .66, .3, M.negro), cristal(.66, .16)), .92, 2.95);
  pone(moleteado(.92, .36, 76, M.negro), .98, 4.1);
  const num = lienzo(2048, 128, (c, w, h) => { c.fillStyle = '#bc0202'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.font = '700 74px Figtree, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16'].forEach((n, i) => { c.fillText(n, (i + .5) * w / 8, h / 2); c.fillRect((i + 1) * w / 8 - 3, 34, 6, 60); }); });
  const ng = new T.CylinderGeometry(.9, .9, .2, 96, 1, true); ng.rotateX(Math.PI / 2);
  pone(junta(new T.Mesh(ng, new T.MeshStandardMaterial({ map: num, metalness: .85, roughness: .3 })), anillo(.9, .74, .19, M.cobre)), 1.29, 5.25);
  pone(junta(anillo(.94, .72, .34, M.negro), cristal(.72, .2)), 1.58, 6.5);
  const texto = lienzo(1024, 1024, (c, w) => { c.clearRect(0, 0, w, w); c.translate(w / 2, w / 2); c.fillStyle = '#ffffff'; c.font = '600 46px Figtree, sans-serif'; c.textAlign = 'center'; const s = 'JHONSON CHACÓN * 50 mm * 1:1.4 * PANAMÁ * BRAINSTORM * '; [...s].forEach((l, i) => { c.save(); c.rotate(i / s.length * Math.PI * 2); l === '*' ? estampa(c, 'escudo', 0, -458, 56, '#ff0000') : c.fillText(l, 0, -444); c.restore(); }); });
  const cara = new T.Mesh(new T.RingGeometry(.74, .93, 96), new T.MeshStandardMaterial({ map: texto, transparent: true, roughness: .5, metalness: .4 })); cara.position.z = .062;
  pone(junta(anillo(.96, .74, .12, M.negro), cara, (() => { const a = anillo(.975, .955, .05, M.cobre); return a; })()), 1.82, 7.7);

  const tubo = new T.Mesh(new T.CylinderGeometry(.7, .6, 1.05, 64, 1, true), new T.MeshStandardMaterial({ color: 0x0b0706, roughness: .7, side: T.BackSide })); tubo.rotation.x = Math.PI / 2; tubo.position.z = 1.28; lente.add(tubo);

  let ultA = -1;
  /* --- Controles --- */
  G.userData = {
    M, piezas, retrato, d1, d2, led,
    abre: a => { if (Math.abs(a - ultA) < .001) return; ultA = a; const RR = .7, r = .01 + a * .64, f = Math.acos(Math.min(1, r / RR)); hojas.forEach(h => { const p = h.geometry.attributes.position; p.setXYZ(0, 0, r, 0); for (let k = 0; k < NS; k++) { const q = Math.PI / 2 + f - 2 * f * k / (NS - 1); p.setXYZ(k + 1, Math.cos(q) * RR, Math.sin(q) * RR, 0); } p.needsUpdate = true; h.rotation.z = (1 - a) * .5; h.visible = a < .97; }); },
    desarma: e => { piezas.forEach(p => { p.position.z = p.userData.z + p.userData.k * e; }); arriba.position.y = e * .85; abajo.position.y = -e * .55; atras.position.z = -e * .9; dentro.position.y = e * .25; tubo.visible = e < .02; }
  };
  G.userData.abre(0);
  return G;
};

// Piezas flotantes: botones de herramienta (icono) y fichas con un término
const ICONOS = {
  seleccion: 'F M30 14 30 80 46 65 58 90 70 84 58 60 80 58Z', directa: 'S M30 16 30 78 45 64 57 88 68 83 57 59 78 57Z',
  pluma: 'S M50 12C66 34 72 46 66 62L58 76H42L34 62C28 46 34 34 50 12ZM50 14V50M50 58m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0M38 88H62', texto: 'F M20 16H80V36H73C72 28 69 25 60 25H56V76C56 80 58 81 65 82V87H35V82C42 81 44 80 44 76V25H40C31 25 28 28 27 36H20Z',
  pincel: 'S M84 14C64 28 50 42 42 54L52 64C64 54 76 38 84 14ZM40 57C28 58 30 74 16 82C34 90 50 82 50 67Z', gotero: 'S M58 30 70 42 34 78 18 82 22 66ZM54 26 74 46M64 28 72 18C80 12 90 22 82 30L73 37',
  curva: 'S M18 78C18 30 82 70 82 22M10 70H26V86H10ZM74 14H90V30H74Z', formas: 'S M14 14H60V60H14ZM86 62a24 24 0 1 1-48 0a24 24 0 1 1 48 0Z',
  tijeras: 'S M34 28a11 11 0 1 1-22 0a11 11 0 1 1 22 0ZM34 72a11 11 0 1 1-22 0a11 11 0 1 1 22 0ZM32 34 88 74M32 66 88 26', lupa: 'S M66 42a24 24 0 1 1-48 0a24 24 0 1 1 48 0ZM60 60 86 86M42 31V53M31 42H53',
  mesa: 'S M26 26H74V74H26ZM26 8V18M74 8V18M26 82V92M74 82V92M8 26H18M82 26H92M8 74H18M82 74H92', degradado: 'S M12 30H88V70H12ZM30 30V70M44 30V70M55 30V70M64 30V70M71 30V70M77 30V70M82 30V70'
};
const placa = (w, h, r, d) => { const s = new T.Shape(), x = w / 2, y = h / 2, q = r * .448; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.bezierCurveTo(x - q, -y, x, -y + q, x, -y + r); s.lineTo(x, y - r); s.bezierCurveTo(x, y - q, x - q, y, x - r, y); s.lineTo(-x + r, y); s.bezierCurveTo(-x + q, y, -x, y - q, -x, y - r); s.lineTo(-x, -y + r); s.bezierCurveTo(-x, -y + q, -x + q, -y, -x + r, -y); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: .035, bevelSize: .035, bevelSegments: 4, curveSegments: 14 }); g.translate(0, 0, -d / 2); return g; };
export const pieza = (que, fondo, tinta) => {
  const ic = ICONOS[que], f = '700 84px Figtree, sans-serif', c0 = document.createElement('canvas').getContext('2d'); c0.font = f;
  const w = ic ? 256 : Math.ceil(c0.measureText(que).width) + 180, h = ic ? 256 : 160, esc = ic ? .62 / 256 : .46 / 160, d = ic ? .16 : .1;
  const t = lienzo(w, h, c => { c.fillStyle = c.strokeStyle = tinta; if (!ic) { c.font = f; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(que, w / 2 + 34, h / 2 + 6); estampa(c, 'escudo', 72, h / 2, 100, tinta); return; } estampa(c, 'escudo', 214, 208, 56, tinta); c.translate(30, 30); c.scale(1.62, 1.62); c.lineWidth = 6; c.lineJoin = c.lineCap = 'round'; const p = new Path2D(ic.slice(2)); ic[0] === 'F' ? c.fill(p) : c.stroke(p); });
  const g = new T.Group(), W = w * esc, H = h * esc, cu = new T.Mesh(placa(W - .07, H - .07, ic ? .11 : H / 2 - .036, d), new T.MeshStandardMaterial({ color: fondo, roughness: .34, metalness: .12 }));
  const cara = new T.Mesh(new T.PlaneGeometry(W, H), new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })), dor = cara.clone(); cara.position.z = d / 2 + .038; dor.position.z = -cara.position.z; dor.rotation.y = Math.PI; g.add(cu, cara, dor); g.userData.w = W; return g;
};

export const etiqueta = (txt, claro) => {
  const f = '600 54px Figtree, sans-serif', c0 = document.createElement('canvas').getContext('2d'); c0.font = f; const w = Math.ceil(c0.measureText(txt).width) + 134, h = 108;
  const t = lienzo(w, h, c => { c.beginPath(); c.roundRect(3, 3, w - 6, h - 6, 52); c.fillStyle = claro ? '#ffffff' : '#bc0202'; c.fill(); c.fillStyle = claro ? '#000000' : '#fff'; c.font = f; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, w / 2 + 20, h / 2 + 4); estampa(c, 'escudo', 58, h / 2, 62, c.fillStyle); });
  const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, toneMapped: false })); s.userData.p = [w / h * .36, .36]; return s;
};

export { T };
