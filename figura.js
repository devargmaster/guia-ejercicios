// Motor de la figura: un esqueleto 2D que se dibuja en SVG y se anima entre
// poses. Cada pose da la cadera, el ángulo del torso y, para cada brazo y
// pierna, o bien sus ángulos ({a:[segmento1, segmento2]}) o un punto a donde
// tiene que llegar la mano/el tobillo ({to:[x,y], bend:±1}); en ese caso el
// codo/la rodilla se calculan solos (cinemática inversa de dos huesos).
//
// Ángulos en grados: 0 = hacia abajo, 90 = hacia adelante (derecha),
// 180 = hacia arriba, -90 = hacia atrás (izquierda).

export const SUELO = 183;
const L = { torso: 48, cuello: 15, cabeza: 9, brazo: 26, antebrazo: 24, muslo: 34, pierna: 34, pie: 10 };
const R = Math.PI / 180;
const NS = 'http://www.w3.org/2000/svg';

const dir = (a) => [Math.sin(a * R), Math.cos(a * R)];
const mover = (p, a, l) => { const d = dir(a); return [p[0] + d[0] * l, p[1] + d[1] * l]; };
const angulo = (p, q) => Math.atan2(q[0] - p[0], q[1] - p[1]) / R;

function extremidad(raiz, spec, l1, l2) {
  if (spec.a) {
    const j = mover(raiz, spec.a[0], l1);
    return { j, e: mover(j, spec.a[1], l2), a2: spec.a[1] };
  }
  const t = spec.to;
  let d = Math.hypot(t[0] - raiz[0], t[1] - raiz[1]);
  d = Math.min(Math.max(d, Math.abs(l1 - l2) + 0.5), l1 + l2 - 0.01);
  const phi = angulo(raiz, t);
  const c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d);
  const alfa = Math.acos(Math.max(-1, Math.min(1, c))) / R;
  const j = mover(raiz, phi + (spec.bend ?? 1) * alfa, l1);
  const a2 = angulo(j, t);
  return { j, e: mover(j, a2, l2), a2 };
}

function espejo(spec, cx) {
  if (spec.a) return { a: spec.a.map((v) => -v) };
  return { to: [2 * cx - spec.to[0], spec.to[1]], bend: -(spec.bend ?? 1) };
}

function esqueleto(p, frente, sym) {
  const cadera = p.hip;
  const hombro = mover(cadera, p.torso, L.torso);
  const cabeza = mover(hombro, p.torso + (p.head || 0), L.cuello);
  const lados = {};
  for (const [k, lado] of [['N', 1], ['F', -1]]) {
    const espejar = sym && lado < 0;
    const armSpec = espejar ? espejo(p.armN, cadera[0]) : p['arm' + k];
    const legSpec = espejar ? espejo(p.legN, cadera[0]) : p['leg' + k];
    const ancho = (pt, w) => (frente ? mover(pt, p.torso - 90 * lado, w) : pt);
    const h = ancho(hombro, 13);
    const c = ancho(cadera, 8);
    const b = extremidad(h, armSpec, L.brazo, L.antebrazo);
    const g = extremidad(c, legSpec, L.muslo, L.pierna);
    let pie = p.feet ?? g.a2 + (frente ? 90 * lado : 90);
    if (espejar && p.feet != null) pie = -p.feet;
    lados[k] = { hombro: h, codo: b.j, mano: b.e, cadera: c, rodilla: g.j, tobillo: g.e, punta: mover(g.e, pie, L.pie) };
  }
  return { cadera, hombro, cabeza, mirada: p.torso + (p.head || 0) - 90, lados };
}

function mezclar(a, b, t) {
  if (typeof a === 'number') return a + (b - a) * t;
  if (Array.isArray(a)) return a.map((v, i) => mezclar(v, b[i], t));
  if (a && typeof a === 'object') {
    const o = {};
    for (const k in a) o[k] = b && k in b ? mezclar(a[k], b[k], t) : a[k];
    return o;
  }
  return a;
}

function el(tag, attrs, padre) {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  padre.appendChild(n);
  return n;
}
const pts = (...ps) => ps.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

function dibujarProps(g, props = []) {
  for (const pr of props) {
    if (pr.t === 'colchoneta') el('rect', { class: 'prop-suave', x: pr.x1 ?? -100, y: SUELO - 3, width: (pr.x2 ?? 300) - (pr.x1 ?? -100), height: 4, rx: 2 }, g);
    if (pr.t === 'banco') {
      el('rect', { class: 'prop', x: pr.x1, y: pr.y, width: pr.x2 - pr.x1, height: 7, rx: 2 }, g);
      el('line', { class: 'prop-linea', x1: pr.x1 + 6, y1: pr.y + 6, x2: pr.x1 + 6, y2: SUELO }, g);
      el('line', { class: 'prop-linea', x1: pr.x2 - 6, y1: pr.y + 6, x2: pr.x2 - 6, y2: SUELO }, g);
    }
    if (pr.t === 'barra') {
      el('line', { class: 'prop-linea', x1: pr.x1, y1: pr.y, x2: pr.x1, y2: SUELO }, g);
      el('line', { class: 'prop-linea', x1: pr.x2, y1: pr.y, x2: pr.x2, y2: SUELO }, g);
      el('line', { class: 'prop-barra', x1: pr.x1 - 4, y1: pr.y, x2: pr.x2 + 4, y2: pr.y }, g);
    }
    if (pr.t === 'cajon') el('rect', { class: 'prop-caja', x: pr.x1, y: pr.y, width: pr.x2 - pr.x1, height: SUELO - pr.y, rx: 2 }, g);
    if (pr.t === 'pared') el('rect', { class: 'prop-suave', x: pr.x - 8, y: 0, width: 8, height: SUELO }, g);
    // Máquinas: estructura (líneas), almohadillas (rect), asiento con respaldo y poleas
    if (pr.t === 'linea') el('polyline', { class: 'prop-linea', points: pts(...pr.p), 'stroke-width': pr.w ?? 4 }, g);
    if (pr.t === 'rect') el('rect', { class: 'prop-caja', x: pr.x, y: pr.y, width: pr.w, height: pr.h, rx: 3 }, g);
    if (pr.t === 'asiento') {
      const medio = (pr.x1 + pr.x2) / 2;
      el('line', { class: 'prop-linea', x1: medio, y1: pr.y + 5, x2: medio, y2: SUELO }, g);
      el('line', { class: 'prop-linea', x1: medio - 16, y1: SUELO - 1, x2: medio + 16, y2: SUELO - 1 }, g);
      if (pr.respaldo) el('polyline', { class: 'prop-respaldo', points: pts(...pr.respaldo) }, g);
      el('rect', { class: 'prop', x: pr.x1, y: pr.y, width: pr.x2 - pr.x1, height: 7, rx: 3 }, g);
    }
    if (pr.t === 'polea') el('circle', { class: 'prop-polea', cx: pr.x, cy: pr.y, r: 4 }, g);
  }
}

// Accesorios que siguen al cuerpo (cables, palancas, rodillos, agarres, plataforma)
const DINAMICOS = new Set(['cable', 'palanca', 'agarre', 'rodillo', 'disco', 'plataforma']);
function punto(s, nombre) {
  const { N, F } = s.lados;
  const medio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return {
    manoN: N.mano, manoF: F.mano, manos: medio(N.mano, F.mano), tobilloN: N.tobillo, tobilloF: F.tobillo,
    rodillaN: N.rodilla, hombro: s.hombro, pieN: medio(N.tobillo, N.punta),
  }[nombre];
}

// Crea la figura dentro de un <svg> y devuelve un objeto para dibujar poses.
// Encuadre: 'ancho' usa todo el ancho y recorta el espacio vacío de arriba;
// 'cuadrado' hace zoom a la figura (para las miniaturas).
function encuadrar(ej, modo) {
  const frente = ej.vista === 'frente';
  let x0 = 200, x1 = 0, y0 = 200;
  const n = ej.poses.length;
  for (let i = 0; i < n; i++) for (const k of [0, 0.5]) {
    const s = esqueleto(mezclar(ej.poses[i], ej.poses[(i + 1) % n], k), frente, ej.sym);
    const ps = [s.cadera, s.hombro, ...Object.values(s.lados).flatMap((l) => Object.values(l))];
    for (const p of ps) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); }
    x0 = Math.min(x0, s.cabeza[0] - L.cabeza); x1 = Math.max(x1, s.cabeza[0] + L.cabeza); y0 = Math.min(y0, s.cabeza[1] - L.cabeza);
  }
  for (const pr of ej.props || []) {
    if (pr.t === 'barra') { y0 = Math.min(y0, pr.y); x0 = Math.min(x0, pr.x1); x1 = Math.max(x1, pr.x2); }
    if (pr.t === 'banco' || pr.t === 'cajon') { x0 = Math.min(x0, pr.x1); x1 = Math.max(x1, pr.x2); }
    if (pr.t === 'pared') { x0 = Math.min(x0, pr.x - 8); x1 = Math.max(x1, pr.x); }
    const extra = [...(pr.p || []), ...(pr.respaldo || []), ...(pr.desde ? [pr.desde] : [])];
    if (pr.t === 'rect') extra.push([pr.x, pr.y], [pr.x + pr.w, pr.y + pr.h]);
    if (pr.t === 'asiento') extra.push([pr.x1, pr.y], [pr.x2, pr.y]);
    if (pr.t === 'polea') extra.push([pr.x - 5, pr.y - 5], [pr.x + 5, pr.y + 5]);
    for (const q of extra) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); }
  }
  const abajo = SUELO + 7, top = Math.max(0, y0 - 14);
  if (modo === 'ancho') return [0, top, 200, abajo - top];
  const lado = Math.max(x1 - x0 + 28, abajo - top, 110);
  return [(x0 + x1) / 2 - lado / 2, abajo - lado, lado, lado];
}

export function crearFigura(svg, ej, modo = 'cuadrado') {
  svg.setAttribute('viewBox', encuadrar(ej, modo).map((v) => v.toFixed(1)).join(' '));
  svg.replaceChildren();
  const frente = ej.vista === 'frente';
  const foco = new Set(ej.foco || []);
  const clase = (parte, lejos) => 'seg' + (lejos && !frente ? ' lejos' : '') + (foco.has(parte) ? ' foco' : '');

  dibujarProps(el('g', {}, svg), ej.props);
  el('line', { class: 'suelo', x1: -100, y1: SUELO, x2: 300, y2: SUELO }, svg);

  const piernaF = el('polyline', { class: clase('piernas', true) }, svg);
  const brazoF = frente ? null : el('polyline', { class: clase('brazos', true) }, svg);
  const torso = el(frente ? 'polygon' : 'line', { class: clase('torso') + ' torso' }, svg);
  const cabeza = el('circle', { class: 'cabeza', r: L.cabeza }, svg);
  const ojo = frente ? null : el('circle', { class: 'ojo', r: 1.6 }, svg);
  const piernaN = el('polyline', { class: clase('piernas') }, svg);
  const brazoF2 = frente ? el('polyline', { class: clase('brazos') }, svg) : null;
  const brazoN = el('polyline', { class: clase('brazos') }, svg);
  const conPesas = (ej.props || []).some((p) => p.t === 'mancuernas');
  const dinamicos = (ej.props || []).filter((p) => DINAMICOS.has(p.t)).map((pr) => {
    const tag = pr.t === 'cable' || pr.t === 'palanca' || pr.t === 'plataforma' ? 'line' : 'circle';
    const clase = { cable: 'cable', palanca: 'prop-palanca', plataforma: 'prop-palanca', agarre: 'agarre', rodillo: 'prop-rodillo', disco: 'pesa' }[pr.t];
    const r = { agarre: 4, rodillo: 6.5, disco: pr.r ?? 6 }[pr.t];
    const n = pr.en === 'manos' && pr.t === 'agarre' ? 2 : 1;
    return { pr, els: Array.from({ length: n }, () => el(tag, { class: clase, ...(r ? { r } : {}) }, svg)) };
  });
  const pesas = conPesas ? [el('circle', { class: 'pesa', r: 6.5 }, svg), el('circle', { class: 'pesa', r: 6.5 }, svg)] : [];

  return {
    dibujar(pose) {
      const s = esqueleto(pose, frente, ej.sym);
      const { N, F } = s.lados;
      piernaF.setAttribute('points', pts(F.cadera, F.rodilla, F.tobillo, F.punta));
      piernaN.setAttribute('points', pts(N.cadera, N.rodilla, N.tobillo, N.punta));
      (brazoF || brazoF2).setAttribute('points', pts(F.hombro, F.codo, F.mano));
      brazoN.setAttribute('points', pts(N.hombro, N.codo, N.mano));
      if (frente) torso.setAttribute('points', pts(N.hombro, F.hombro, F.cadera, N.cadera));
      else { torso.setAttribute('x1', s.cadera[0]); torso.setAttribute('y1', s.cadera[1]); torso.setAttribute('x2', s.hombro[0]); torso.setAttribute('y2', s.hombro[1]); }
      cabeza.setAttribute('cx', s.cabeza[0]); cabeza.setAttribute('cy', s.cabeza[1]);
      if (ojo) { const o = mover(mover(s.cabeza, s.mirada, 4.5), s.mirada + 90, 1.5); ojo.setAttribute('cx', o[0]); ojo.setAttribute('cy', o[1]); }
      for (const { pr, els } of dinamicos) {
        if (pr.t === 'cable' || pr.t === 'palanca') {
          const b = punto(s, pr.hasta);
          Object.entries({ x1: pr.desde[0], y1: pr.desde[1], x2: b[0], y2: b[1] }).forEach(([k, v]) => els[0].setAttribute(k, v));
        } else if (pr.t === 'plataforma') {
          const c = mover(punto(s, pr.en), pr.ang - 90, 5);
          const a = mover(c, pr.ang, -(pr.largo ?? 44) / 2), b = mover(c, pr.ang, (pr.largo ?? 44) / 2);
          Object.entries({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] }).forEach(([k, v]) => els[0].setAttribute(k, v));
        } else {
          const ps = els.length === 2 ? [N.mano, F.mano] : [punto(s, pr.en)];
          ps.forEach((q, i) => { els[i].setAttribute('cx', q[0]); els[i].setAttribute('cy', q[1]); });
        }
      }
      if (pesas.length) [N.mano, F.mano].forEach((m, i) => { pesas[i].setAttribute('cx', m[0]); pesas[i].setAttribute('cy', m[1]); });
    },
  };
}

const suave = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t);

// Anima la figura recorriendo las poses del ejercicio en bucle.
export function animar(fig, ej, { alCambiar } = {}) {
  const poses = ej.poses;
  const mov = ej.tempo ?? 1300;
  const pausa = ej.pausa ?? 350;
  const tramo = mov + pausa;
  const total = tramo * poses.length;
  let t = 0, vel = 1, jugando = true, ultimo = null, raf = 0;

  function pintar() {
    const i = Math.floor(t / tramo) % poses.length;
    const dentro = t % tramo;
    const k = dentro < pausa ? 0 : suave((dentro - pausa) / mov);
    fig.dibujar(mezclar(poses[i], poses[(i + 1) % poses.length], k));
  }
  function cuadro(ahora) {
    if (ultimo != null) t = (t + (ahora - ultimo) * vel) % total;
    ultimo = ahora;
    pintar();
    raf = requestAnimationFrame(cuadro);
  }
  const ctl = {
    play() { if (!jugando) { jugando = true; ultimo = null; raf = requestAnimationFrame(cuadro); alCambiar?.(ctl); } },
    pausa() { jugando = false; cancelAnimationFrame(raf); alCambiar?.(ctl); },
    mostrar(i) { ctl.pausa(); t = i * tramo; pintar(); },
    velocidad(v) { vel = v; alCambiar?.(ctl); },
    get jugando() { return jugando; },
    get vel() { return vel; },
    destruir() { cancelAnimationFrame(raf); },
  };
  raf = requestAnimationFrame(cuadro);
  return ctl;
}
