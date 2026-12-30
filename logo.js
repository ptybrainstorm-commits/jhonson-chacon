// El logo de Jhonson, listo para estampar en cualquier lienzo: logo completo (jc) y escudo solo
const trae = u => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u; });
const [jc, escudo] = await Promise.all([trae('img/jc.svg'), trae('img/escudo.svg')]);
const IM = { jc, escudo }; export const PROP = { jc: 3394 / 824, escudo: 498 / 826 };
const tmp = document.createElement('canvas');
// Estampa centrado en x, y con el alto dado
export const estampa = (c, que, x, y, alto, color) => { const im = IM[que]; if (!im) return; const an = alto * PROP[que], k = 2; tmp.width = Math.ceil(an * k); tmp.height = Math.ceil(alto * k); const t = tmp.getContext('2d'); t.drawImage(im, 0, 0, tmp.width, tmp.height); t.globalCompositeOperation = 'source-in'; t.fillStyle = color; t.fillRect(0, 0, tmp.width, tmp.height); c.drawImage(tmp, x - an / 2, y - alto / 2, an, alto); };
