// Escenario giratorio de teatro: cuatro sets en miniatura por disco. Cada set se "levanta" cuando queda al frente.
import * as T from './lib/three.module.min.js';
import { RoundedBoxGeometry } from './lib/RoundedBoxGeometry.js';
import { estampa } from './logo.js';

const mats = {}, M = (c, r = .72, m = 0, em) => mats[[c, r, m, em]] ??= new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, emissive: em || 0x000000, emissiveIntensity: em ? 1 : 0 });
const CR = 0xffffff, AR = 0xecd9a6, CO = 0xbc0202, CA = 0x132440, AM = 0xff0000, RO = 0xbf092f, VE = 0xd6a63a, AZ = 0x16476a, CB = 0xd5dae0;
const listo = o => { o.castShadow = o.receiveShadow = true; return o; };
const caja = (w, h, d, c, x = 0, y = 0, z = 0, r = .03) => { const o = listo(new T.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), typeof c === 'number' ? M(c) : c)); o.position.set(x, y + h / 2, z); return o; };
const cil = (a, b, h, c, x = 0, y = 0, z = 0, s = 32) => { const o = listo(new T.Mesh(new T.CylinderGeometry(a, b, h, s), typeof c === 'number' ? M(c) : c)); o.position.set(x, y + h / 2, z); return o; };
const bola = (r, c, x, y, z) => { const o = listo(new T.Mesh(new T.SphereGeometry(r, 28, 20), typeof c === 'number' ? M(c) : c)); o.position.set(x, y, z); return o; };
const grupo = (x, y, z, ...a) => { const g = new T.Group(); g.position.set(x, y, z); a.length && g.add(...a); return g; };
const gira = (o, x, y, z) => { o.rotation.set(x, y, z); return o; };
const pinta = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
const lamina = (w, h, t, x, y, z) => { const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, roughness: .7, transparent: true })); o.position.set(x, y, z); return o; };
const arbol = (x, z, s = 1) => grupo(x, 0, z, cil(.03 * s, .04 * s, .25 * s, CA), bola(.19 * s, VE, 0, .4 * s, 0), bola(.13 * s, VE, .1 * s, .54 * s, .03));

const sets = {
  /* --- Grupo Uno: una grúa apila un proyecto inmobiliario --- */
  uno() {
    const vent = (c, l) => pinta(128, 256, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 9; j++) { x.fillStyle = (i * 7 + j * 5) % 4 ? l : '#ffffff'; x.fillRect(12 + i * 28, 14 + j * 27, 18, 16); } });
    const torre = (w, h, d, c, l, x, z) => { const t = new T.MeshStandardMaterial({ map: vent(c, l), roughness: .6 }), g = grupo(x, 0, z), b = listo(new T.Mesh(new T.BoxGeometry(w, h, d), [t, t, M(CR), M(CR), t, t])); b.position.y = h / 2; g.add(b, caja(w + .06, .05, d + .06, CR, 0, h, 0)); return g; };
    const g = grupo(0, 0, 0, torre(.62, 1.75, .6, '#bc0202', '#830000', -1.05, 1.25), torre(.55, 1.15, .55, '#ecd9a6', '#830000', -.42, 1.75), torre(.5, .8, .5, '#ffffff', '#16476a', -1.25, 2.1), arbol(-.75, 2.55), arbol(1.45, 2.3, 1.2), arbol(.1, 2.7, .8));
    const pisos = [0, 1, 2, 3, 4].map(i => { const p = caja(.8, .24, .62, i % 2 ? CR : CO, .55, 0, 1.75, .02); g.add(p); return p; });
    const pluma = grupo(1.35, 0, 1.2, cil(.05, .06, 2.4, AM), caja(1.5, .07, .07, AM, -.5, 2.38, 0), caja(.34, .2, .2, CA, .3, 2.28, 0), caja(.2, .22, .2, CR, 0, 2.1, .1)), cable = cil(.008, .008, 1, CA, -.8, 1.35, 0); pluma.add(cable); g.add(pluma);
    return { g, anima(t, k) { const f = k * 5.6; pisos.forEach((p, i) => { const q = Math.min(1, Math.max(0, f - i)); p.position.y = .12 + i * .245 + (1 - q) * 1.5; p.visible = q > .02; }); const i = Math.min(4, Math.floor(f)), q = Math.min(1, f - i), yy = .3 + i * .245 + (1 - q) * 1.5; const L = Math.max(.1, 2.36 - yy); cable.scale.y = L; cable.position.y = 2.36 - L / 2; pluma.rotation.y = -.55 + Math.sin(t * .5) * .04; } };
  },
  /* --- Grupo Pompa: mesa de diseño gigante --- */
  pompa() {
    const pant = pinta(512, 320, (x, w, h) => { x.fillStyle = '#132440'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; x.fillRect(70, 20, 340, 280); x.fillStyle = '#bc0202'; x.beginPath(); x.arc(190, 150, 78, 0, 7); x.fill(); x.fillStyle = '#ff0000'; x.beginPath(); x.moveTo(230, 240); x.lineTo(310, 70); x.lineTo(388, 240); x.fill(); x.strokeStyle = '#132440'; x.lineWidth = 4; x.strokeRect(108, 68, 164, 164); x.fillStyle = '#132440';[[108, 68], [272, 68], [108, 232], [272, 232]].forEach(([a, b]) => x.fillRect(a - 7, b - 7, 14, 14));['#bf092f', '#ff0000', '#d6a63a', '#16476a'].forEach((c, i) => { x.fillStyle = c; x.fillRect(434, 40 + i * 62, 48, 48); }); });
    const g = grupo(0, 0, 0, caja(3, .12, 1.4, 0x16476a, 0, .5, 1.75, .05)); [[-1.35, 1.2], [1.35, 1.2], [-1.35, 2.3], [1.35, 2.3]].forEach(([x, z]) => g.add(cil(.05, .04, .5, CA, x, 0, z)));
    g.add(caja(1.6, 1.05, .08, CA, -.25, .82, 1.4, .05), lamina(1.5, .94, pant, -.25, 1.345, 1.445), cil(.06, .06, .2, CB, -.25, .62, 1.4), cil(.3, .32, .04, CB, -.25, .62, 1.42));
    const aban = grupo(1.0, .66, 1.95); ['#bf092f', '#bc0202', '#ff0000', '#d6a63a', '#16476a', '#ffffff'].forEach((c, i) => { const p = caja(.16, .012, .72, M(c), 0, i * .013, -.32, .005), q = grupo(0, 0, 0, p); q.rotation.y = .9 - i * .34; aban.add(q); }); g.add(aban);
    const lap = grupo(-1.15, .72, 2.15, cil(.05, .05, .9, AM), cil(.05, 0, .16, CR, 0, -.16, 0), cil(.052, .052, .08, RO, 0, .9, 0)); gira(lap, 0, .5, 1.35); g.add(lap);
    const taza = grupo(.95, .62, 2.35, cil(.12, .1, .2, CR), cil(.1, .1, .01, CA, 0, .185, 0)); g.add(taza);
    return { g, anima(t, k) { aban.children.forEach((q, i) => q.rotation.y = .9 - i * .34 * Math.min(1, k * 1.6)); lap.position.x = -1.15 + Math.sin(t * 1.4) * .1 * k; } };
  },
  /* --- Concejo Provincial: edificio público y expedientes --- */
  concejo() {
    const g = grupo(0, 0, 0); [0, 1, 2].forEach(i => g.add(caja(3 - i * .24, .1, 1.6 - i * .24, CR, 0, i * .1, 1.45, .02)));
    g.add(caja(2.2, 1.05, .8, AR, 0, .3, 1.2, .02)); for (let i = 0; i < 6; i++) g.add(grupo(-1.05 + i * .42, .3, 1.78, cil(.075, .085, 1, CR), caja(.22, .05, .22, CR, 0, 1, 0), caja(.22, .05, .22, CR)));
    g.add(caja(2.55, .14, 1.15, CR, 0, 1.35, 1.4, .02)); const s = new T.Shape(); s.moveTo(-1.28, 0); s.lineTo(0, .5); s.lineTo(1.28, 0); const f = listo(new T.Mesh(new T.ExtrudeGeometry(s, { depth: 1.1, bevelEnabled: false }), M(CO))); f.position.set(0, 1.49, .85); g.add(f, caja(.4, .72, .04, CA, 0, .3, 1.6));
    const pila = grupo(1.35, 0, 2.55); for (let i = 0; i < 8; i++) pila.add(gira(caja(.44, .055, .32, [CR, AR, CO, AM][i % 4], 0, i * .058, 0, .01), 0, Math.sin(i * 9) * .25, 0)); g.add(pila);
    const sello = grupo(-1.3, 0, 2.55, cil(.17, .19, .1, CA), cil(.05, .05, .2, CB, 0, .1, 0), bola(.1, CB, 0, .36, 0)); g.add(sello, caja(.6, .03, .42, CR, -1.3, 0, 2.55, .01));
    return { g, anima(t, k) { pila.children.forEach((p, i) => p.position.y = .03 + i * .058 + (1 - Math.min(1, Math.max(0, k * 9 - i))) * 1.2); sello.position.y = .03 + Math.abs(Math.sin(t * 1.6)) ** 3 * .32; } };
  },
  /* --- ADN Creativo: imprenta y valla --- */
  adn() {
    const papel = pinta(256, 1024, (x, w) => { ['#bf092f', '#ff0000', '#bc0202', '#16476a'].forEach((c, i) => { x.fillStyle = '#ffffff'; x.fillRect(0, i * 256, w, 256); x.fillStyle = c; x.fillRect(22, i * 256 + 20, w - 44, 216); x.fillStyle = '#ffffff'; x.beginPath(); i % 2 ? x.arc(w / 2, i * 256 + 110, 58, 0, 7) : x.rect(70, i * 256 + 56, 116, 100); x.fill(); x.fillRect(50, i * 256 + 190, w - 100, 14); }); }); papel.wrapT = T.RepeatWrapping; papel.repeat.y = .7;
    const g = grupo(0, 0, 0, caja(1.5, .8, .85, CA, -.7, 0, 1.3, .06), caja(1.5, .16, .85, CO, -.7, .8, 1.3, .05), caja(.34, .2, .03, AM, -1.15, .45, 1.74));
    const rod = [[.96, 1.72], [.96, 1.3]].map(([y, z], i) => { const r = listo(new T.Mesh(new T.CylinderGeometry(.13, .13, 1.4, 28), M(CB, .3, .9))); r.rotation.z = Math.PI / 2; r.position.set(-.7, y + .1, z); g.add(r); return r; });
    const hoja = new T.Mesh(new T.PlaneGeometry(1.15, 1.5), new T.MeshStandardMaterial({ map: papel, side: T.DoubleSide, roughness: .8 })); listo(hoja); hoja.position.set(-.7, .52, 2.2); hoja.rotation.x = -1.02; g.add(hoja);
    const af = papel.clone(); af.repeat.set(1, .25); af.offset.y = .25; const valla = grupo(1.05, 0, 1.45, cil(.045, .05, 1.1, CA, -.4), cil(.045, .05, 1.1, CA, .4), caja(1.35, 1.02, .08, CR, 0, 1.02, 0), lamina(1.24, .92, af, 0, 1.53, .045)); g.add(valla);
    [0, 1, 2].forEach(i => g.add(gira(cil(.15, .15, .7, [RO, CR, AM][i], .6 + i * .36, .15 - .35 + .0, 2.55), Math.PI / 2, 0, .1)));
    let n = 0; return { g, anima(t) { papel.offset.y = t * .09; rod[0].rotation.x = t * 2; rod[1].rotation.x = -t * 2; const q = Math.floor(t / 1.8) % 4; if (q !== n) { n = q; af.offset.y = q * .25; } } };
  },
  /* --- BRAINSTORM: estudio de foto --- */
  brain() {
    const ciclo = new T.Shape(); ciclo.moveTo(0, 0); ciclo.lineTo(1.35, 0); ciclo.lineTo(1.35, .03); ciclo.lineTo(.6, .03); ciclo.quadraticCurveTo(.03, .03, .03, .6); ciclo.lineTo(.03, 2.1); ciclo.lineTo(0, 2.1); const cg = new T.ExtrudeGeometry(ciclo, { depth: 2.1, bevelEnabled: false, curveSegments: 20 }); cg.rotateY(-Math.PI / 2); const fondo = listo(new T.Mesh(cg, M(CR, .85))); fondo.position.set(1.05, 0, .95);
    const g = grupo(0, 0, 0, fondo); const tl = new T.TextureLoader().load('img/brain.png'); tl.colorSpace = T.SRGBColorSpace; const lo = lamina(1.1, .98, tl, 0, 1.2, 1.3); g.add(lo);
    const foco = (x, z, r) => { const c = grupo(0, 1.7, 0, caja(.62, .62, .2, CA, 0, -.31, 0, .04), (() => { const p = new T.Mesh(new T.PlaneGeometry(.54, .54), new T.MeshBasicMaterial({ color: 0xffffff })); p.position.z = .105; return p; })()); c.rotation.set(.2, r, 0); return grupo(x, 0, z, cil(.022, .022, 1.7, CA), ...[0, 1, 2].map(i => { const p = cil(.014, .014, .42, CA, 0, 0, 0); p.rotation.set(1.05 * Math.cos(i * 2.1), 0, 1.05 * Math.sin(i * 2.1)); p.position.set(Math.sin(i * 2.1) * -.16, .12, Math.cos(i * 2.1) * .16); return p; }), c); };
    g.add(foco(-1.45, 1.75, 2.3 - Math.PI * .45), foco(1.45, 1.75, -.9));
    const mini = grupo(0, .85, 2.65, caja(.36, .22, .17, CA, 0, 0, 0, .03), caja(.36, .05, .17, CB, 0, .21, 0, .015), caja(.14, .08, .13, CB, 0, .25, 0, .02)); const le = cil(.085, .09, .16, 0x0b0b0e, 0, .11 - .08, -.14); le.rotation.x = Math.PI / 2; mini.add(le); g.add(mini);
    [0, 1, 2].forEach(i => { const a = i * 2.1 + .5, p = cil(.018, .014, .92, CB); p.position.set(Math.sin(a) * .17, .42, 2.65 + Math.cos(a) * .17); p.rotation.set(-Math.cos(a) * .38, 0, Math.sin(a) * .38); g.add(p); });
    return { g, anima(t) { lo.position.y = 1.2 + Math.sin(t * 1.6) * .06; lo.rotation.y = Math.sin(t * .8) * .35; mini.rotation.y = Math.sin(t * .7) * .25; } };
  },
  /* --- Praia Amador: beach club --- */
  praia() {
    const g = grupo(0, 0, 0, caja(3.5, .07, 1.5, 0xe6f0f0, 0, 0, 1.55, .03)); const mar = caja(3.7, .06, .75, M(AZ, .12, .1), 0, .015, 2.62, .03); g.add(mar);
    const palma = (x, z, h, l) => { const c = new T.CatmullRomCurve3([[0, 0, 0], [l * .1, h * .4, 0], [l * .32, h * .8, 0], [l * .5, h, 0]].map(p => new T.Vector3(...p))), tr = listo(new T.Mesh(new T.TubeGeometry(c, 20, .05, 10), M(0x830000))), co = grupo(l * .5, h, 0); for (let i = 0; i < 8; i++) { const s = new T.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(.35, .16, .82, 0); s.quadraticCurveTo(.35, -.16, 0, 0); const q = new T.ShapeGeometry(s, 10), p = q.attributes.position; for (let k = 0; k < p.count; k++) { const xx = p.getX(k); p.setZ(k, xx * .28 - xx * xx * .85); } q.computeVertexNormals(); const f = listo(new T.Mesh(q, new T.MeshStandardMaterial({ color: i % 2 ? VE : 0xd6a63a, side: T.DoubleSide, roughness: .7 }))); f.rotation.set(-Math.PI / 2, 0, i / 8 * Math.PI * 2); co.add(f); } co.add(bola(.06, CA, .05, -.05, .05), bola(.06, CA, -.05, -.05, .02)); return { g: grupo(x, .05, z, tr, co), co }; };
    const p1 = palma(-1.35, 1.35, 1.9, .5), p2 = palma(1.35, 1.2, 1.5, -.5); g.add(p1.g, p2.g);
    const paja = new T.Mesh(new T.ConeGeometry(.95, .55, 9), M(0xbc0202, .95)); listo(paja); paja.position.set(.15, 1.32, 1.25); g.add(paja, caja(1.05, .45, .4, 0x16476a, .15, .07, 1.35, .02), caja(1.15, .05, .5, CR, .15, .52, 1.35, .02), ...[[-.3, 1], [.6, 1], [-.3, 1.5], [.6, 1.5]].map(([x, z]) => cil(.025, .025, 1.02, 0x830000, x, .07, z)));
    [RO, VE, AM].forEach((c, i) => g.add(cil(.035, .035, .16, M(c, .2), -.1 + i * .22, .57, 1.35)));
    const som = grupo(-.62, .07, 2.05, cil(.018, .018, .78, CR)); for (let i = 0; i < 8; i++) { const c = listo(new T.Mesh(new T.ConeGeometry(.45, .2, 4, 1, true, i * Math.PI / 4, Math.PI / 4), new T.MeshStandardMaterial({ color: i % 2 ? CR : RO, side: T.DoubleSide }))); c.position.y = .84; som.add(c); } g.add(som);
    const silla = x => grupo(x, .07, 2.1, caja(.24, .04, .46, CR, 0, .1, 0), gira(caja(.24, .04, .3, CR, 0, .15, -.3), .8, 0, 0)); g.add(silla(-.95), silla(.98));
    return { g, anima(t) { mar.position.y = .045 + Math.sin(t * 1.3) * .018; mar.position.z = 2.62 + Math.sin(t * .9) * .04; p1.co.rotation.z = Math.sin(t * 1.1) * .07; p2.co.rotation.z = Math.sin(t * 1.3 + 1) * .08; } };
  },
  /* --- Método FORESIGHT: semáforo digital --- */
  fore() {
    const g = grupo(0, 0, 0, caja(3.3, .03, .95, CA, 0, 0, 2.1, .01)); [-1.2, -.4, .4, 1.2].forEach(x => g.add(caja(.42, .012, .06, CR, x, .028, 2.1, .004)));
    const luz = [0xff0000, 0xffc400, 0x2fae5a].map((c, i) => { const m = new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .1, roughness: .3 }), b = new T.Mesh(new T.SphereGeometry(.21, 32, 20), m); b.scale.z = .5; b.position.set(0, 2.08 - i * .55, 1.36); g.add(b); const v = listo(new T.Mesh(new T.CylinderGeometry(.25, .25, .24, 32, 1, true, Math.PI * .5, Math.PI), new T.MeshStandardMaterial({ color: CA, side: T.DoubleSide }))); v.rotation.x = Math.PI / 2; v.position.set(0, 2.08 - i * .55, 1.44); g.add(v); return m; });
    g.add(caja(.74, 1.75, .36, 0x0b0b0e, 0, .66, 1.18, .1), cil(.08, .1, .68, CB, 0, 0, 1.18), cil(.3, .34, .08, CB, 0, 0, 1.18));
    const auto = grupo(0, .06, 2.1, caja(.74, .16, .36, CO, 0, .06, 0, .06), caja(.4, .16, .32, CR, -.03, .2, 0, .06), ...[[-.22, .18], [.22, .18], [-.22, -.18], [.22, -.18]].map(([x, z]) => { const r = cil(.08, .08, .05, 0x0b0b0e, x, .025, z); r.rotation.x = Math.PI / 2; return r; })); g.add(auto, arbol(-1.35, 1.2, 1.5), arbol(1.35, 1.3, 1.25), arbol(1, 1.05, .9));
    const barra = [.35, .62, .95].map((h, i) => { const b = caja(.2, h, .2, [RO, AM, VE][i], -.98 + i * .25, 0, 1.45, .03); b.geometry.translate(0, h / 2, 0); b.position.y = 0; g.add(b); return b; });
    return { g, anima(t, k) { const f = (t / 1.7) % 3; luz.forEach((m, i) => m.emissiveIntensity += ((Math.floor(f) === i ? 1.7 : .06) - m.emissiveIntensity) * .12); auto.position.x = ((t * .55) % 3.4) - 1.7; auto.scale.setScalar(Math.min(1, (1.7 - Math.abs(auto.position.x)) * 4 + .001)); barra.forEach((b, i) => b.scale.y = Math.max(.01, Math.min(1, k * 2.4 - i * .4))); } };
  },
  /* --- Boston International School --- */
  boston() {
    const v = pinta(256, 128, (x, w, h) => { x.fillStyle = '#bc0202'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.1)'; for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) x.fillRect(i * 16 + (j % 2) * 8, j * 8, 15, 7); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { x.fillStyle = '#ffffff'; x.fillRect(16 + i * 62, 12 + j * 58, 38, 42); x.fillStyle = '#d6a63a'; x.fillRect(20 + i * 62, 16 + j * 58, 30, 34); x.fillStyle = '#ffffff'; x.fillRect(33 + i * 62, 16 + j * 58, 4, 34); } }), m = new T.MeshStandardMaterial({ map: v, roughness: .8 }), al = x => { const b = listo(new T.Mesh(new T.BoxGeometry(1.15, .95, .7), m)); b.position.set(x, .475, 1.25); return b; };
    const g = grupo(0, 0, 0, al(-.95), al(.95), caja(1.22, .07, .78, CR, -.95, .95, 1.25, .02), caja(1.22, .07, .78, CR, .95, .95, 1.25, .02), caja(.8, 1.35, .85, 0xbc0202, 0, 0, 1.3, .02), caja(.88, .07, .93, CR, 0, 1.35, 1.3, .02));
    const te = listo(new T.Mesh(new T.ConeGeometry(.62, .55, 4), M(CA))); te.rotation.y = Math.PI / 4; te.position.set(0, 1.69, 1.3); g.add(te, caja(.3, .55, .04, CA, 0, 0, 1.73, .01));
    const re = cil(.19, .19, .04, CR, 0, 0, 0); re.rotation.x = Math.PI / 2; re.position.set(0, 1.03, 1.74); const a1 = caja(.02, .14, .02, CA), a2 = caja(.02, .1, .02, CA); a1.geometry.translate(0, .07, 0); a2.geometry.translate(0, .05, 0); const m1 = grupo(0, 1.03, 1.77, a1), m2 = grupo(0, 1.03, 1.77, a2); a1.position.y = a2.position.y = 0; g.add(re, m1, m2);
    const lib = grupo(-1.05, 0, 2.45); [CO, AM, AZ, RO].forEach((c, i) => lib.add(gira(grupo(0, i * .11, 0, caja(.62 - i * .04, .1, .44, c, 0, 0, 0, .01), caja(.6 - i * .04, .07, .43, CR, .02, .015, .012, .005)), 0, (i % 2 ? -.2 : .16), 0))); g.add(lib);
    const bir = grupo(-1.05, .5, 2.45, caja(.5, .03, .5, CA, 0, .13, 0, .005), cil(.15, .17, .13, CA), cil(.01, .01, .2, AM, .22, -.06, .22)); g.add(bir, arbol(1.25, 2.3, 1.3), arbol(.75, 2.6, .9));
    return { g, anima(t, k) { m1.rotation.z = -t * .9; m2.rotation.z = -t * .12; bir.position.y = .46 + Math.abs(Math.sin(t * 1.5)) * .22 * k; bir.rotation.y = t * .5; } };
  }
};

// Letrero colgante con el logo de la empresa
const LOGO = { pompa: ['pompa', 0], concejo: ['concejo', 1], uno: ['grupouno', 0], adn: ['adn', 0], brain: ['brainstorm', 0], praia: ['praia', 0], boston: ['boston', 1], fore: ['jc', 0] };
const letrero = n => {
  if (!LOGO[n]) return null; const [f, claro] = LOGO[n], w = 1.95, h = .74, g = grupo(0, 0, 0), c = document.createElement('canvas'); c.width = 780; c.height = 296; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  if (f === 'jc') estampa(c.getContext('2d'), 'jc', 390, 148, 168, '#ffffff'); else { const im = new Image(); im.onload = () => { const k = Math.min(660 / im.width, (claro && im.height > im.width * .5 ? 280 : 206) / im.height), a = im.width * k, b = im.height * k; c.getContext('2d').drawImage(im, (780 - a) / 2, (296 - b) / 2, a, b); t.needsUpdate = true; }; im.src = `img/logo-${f}.png`; }
  const pl = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); pl.position.z = .062;
  const cu = grupo(0, 0, 0, caja(w + .08, h + .08, .06, CB, 0, -h / 2 - .04, -.012, .1), caja(w, h, .08, claro ? 0xffffff : 0x000000, 0, -h / 2, .015, .09), pl); cu.position.y = -.62;
  g.add(cil(.012, .012, .34, CB, -.7, -.26, 0), cil(.012, .012, .34, CB, .7, -.26, 0), caja(1.7, .05, .05, CA, 0, .06, 0, .02), cu); g.position.set(0, 3.5, .42); return g;
};

export const escenario = tipo => {
  const G = new T.Group(), disco = new T.Group(); G.add(disco);
  const lista = (tipo === 'empresas' ? ['uno', 'pompa', 'concejo', 'adn'] : ['brain', 'praia', 'fore', 'boston']).map(n => Object.assign(sets[n](), { le: letrero(n) }));
  const base = cil(3.3, 3.3, .2, 0xdfe6ea, 0, -.2, 0, 96), canto = cil(3.36, 3.36, .1, M(CB, .28, 1), 0, -.32, 0, 96), pie = cil(2.7, 2.9, .5, CA, 0, -.82, 0, 96); disco.add(base, canto); G.add(pie);
  // Placa fija con el logo en el borde del escenario
  const pt = pinta(1024, 249, x => estampa(x, 'jc', 512, 124, 190, '#ffffff')), pla = grupo(0, -.2, 3.44, caja(2.1, .56, .1, CB, 0, -.28, -.02, .1), caja(2.02, .48, .1, 0x000000, 0, -.24, .01, .09)), pm = new T.Mesh(new T.PlaneGeometry(1.9, .462), new T.MeshBasicMaterial({ map: pt, transparent: true, toneMapped: false })); pm.position.z = .066; pla.add(pm); pla.rotation.x = -.12; G.add(pla);
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, b = new T.Mesh(new T.SphereGeometry(.045, 12, 10), new T.MeshBasicMaterial({ color: 0xffffff })); b.position.set(Math.sin(a) * 3.36, -.21, Math.cos(a) * 3.36); disco.add(b); }
  const tonos = tipo === 'empresas' ? [0x16476a, 0xd6a63a, 0x16476a, 0xd6a63a] : [0x830000, 0xd6a63a, 0x830000, 0xd6a63a];
  lista.forEach((s, i) => { // Telón en V detrás de cada set
    const q = new T.Group(); q.rotation.y = i * Math.PI / 2;[-1, 1].forEach(k => { const p = listo(new T.Mesh(new T.PlaneGeometry(3.1, 2.5), new T.MeshStandardMaterial({ color: tonos[i], roughness: .9 }))); p.position.set(k * 1.1, 1.25, 1.1 + .02); p.rotation.y = -k * Math.PI / 4; p.castShadow = false; q.add(p); });
    q.add(s.g); if (s.le) q.add(s.le); disco.add(q);
  });
  const remate = cil(.09, .09, 2.62, M(CB, .28, 1), 0, 0, 0); disco.add(remate, bola(.15, M(CB, .25, 1), 0, 2.72, 0));
  G.userData.gira = (g, t, qx) => {
    disco.rotation.y = -g * Math.PI / 2 + qx * .35;
    lista.forEach((s, i) => { const d = Math.abs(g - i), k = Math.max(0, 1 - d * 1.5); s.k = (s.k ?? 0) + (k - (s.k ?? 0)) * .035; s.g.visible = d < 1.5; const e = Math.max(.02, Math.min(1, 1.35 - d * 1.35)); s.g.scale.y = e; if (s.le) { const b = Math.min(1, s.k * 1.1, Math.max(0, 1.15 - d * 3)); s.le.visible = b > .02; const r = 1 - Math.pow(1 - b, 3); s.le.position.y = 3.5 + (1 - r) * 2.6; s.le.rotation.x = Math.sin(t * 1.3) * .05 + (1 - r) * .7; s.le.rotation.z = Math.sin(t * .9) * .025; } if (s.g.visible) s.anima(t, Math.min(1, s.k * 1.05)); });
  };
  return G;
};
