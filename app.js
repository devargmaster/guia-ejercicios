import { EJERCICIOS, CATEGORIAS } from './ejercicios.js';
import { crearFigura, animar } from './figura.js';

const app = document.getElementById('app');
const estado = { q: '', cat: 'Todos', scroll: 0 };
const menosMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
let anim = null;
let timer = null;
let instalar = null;

const favs = (() => { try { return new Set(JSON.parse(localStorage.getItem('favs') || '[]')); } catch { return new Set(); } })();
const guardarFavs = () => { try { localStorage.setItem('favs', JSON.stringify([...favs])); } catch {} };
const norm = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

function router() {
  anim?.destruir(); anim = null;
  clearInterval(timer); timer = null;
  const m = location.hash.match(/^#\/e\/([\w-]+)/);
  const ej = m && EJERCICIOS.find((e) => e.id === m[1]);
  if (ej) vistaDetalle(ej); else vistaLista();
}

function imagen(ej, clase) {
  if (ej.imagen) return `<img class="${clase}" src="${ej.imagen}" alt="${ej.nombre}">`;
  return `<svg class="${clase}" role="img" aria-label="Ilustración: ${ej.nombre}" data-fig="${ej.id}"></svg>`;
}

function vistaLista() {
  document.title = 'Guía de ejercicios';
  const chips = ['Todos', '★ Favoritos', 'Sin equipo', 'Máquinas', ...CATEGORIAS];
  app.innerHTML = `
    <header class="portada">
      <div class="fila">
        <h1>Guía de ejercicios</h1>
        <button class="btn-instalar" ${instalar ? '' : 'hidden'}>Instalar</button>
      </div>
      <p class="sub">${EJERCICIOS.length} ejercicios con imagen animada e instrucciones paso a paso</p>
      <input class="buscar" type="search" placeholder="Buscar ejercicio o músculo…" value="${estado.q}" aria-label="Buscar">
      <nav class="chips">${chips.map((c) => `<button class="chip${c === estado.cat ? ' activo' : ''}" data-cat="${c}">${c}</button>`).join('')}</nav>
    </header>
    ${esIOS() && !standalone() ? `<p class="aviso">En iPhone: tocá <b>Compartir</b> → <b>Agregar a inicio</b> para instalarla.</p>` : ''}
    <main class="grilla"></main>`;

  const grilla = app.querySelector('.grilla');
  const pintar = () => {
    const q = norm(estado.q.trim());
    const lista = EJERCICIOS.filter((e) =>
      (estado.cat === 'Todos' || (estado.cat === '★ Favoritos' ? favs.has(e.id) : estado.cat === 'Sin equipo' ? e.equipo === 'Sin equipo' : estado.cat === 'Máquinas' ? !!e.maquina : e.categoria === estado.cat)) &&
      (!q || norm(`${e.nombre} ${e.musculos} ${e.categoria} ${e.equipo}`).includes(q)));
    grilla.innerHTML = lista.length ? lista.map((e) => `
      <a class="tarjeta" href="#/e/${e.id}">
        ${imagen(e, 'mini')}
        <div class="cuerpo">
          <h3>${e.nombre}${favs.has(e.id) ? ' <span class="estrella">★</span>' : ''}</h3>
          <p>${e.musculos}</p>
          <div class="etiquetas"><span>${e.categoria}</span><span>${e.nivel}</span></div>
        </div>
      </a>`).join('') : `<p class="vacio">${estado.cat === '★ Favoritos' ? 'Todavía no marcaste favoritos. Abrí un ejercicio y tocá la estrella.' : 'No hay ejercicios que coincidan.'}</p>`;
    grilla.querySelectorAll('svg[data-fig]').forEach((svg) => {
      const ej = EJERCICIOS.find((e) => e.id === svg.dataset.fig);
      crearFigura(svg, ej).dibujar(ej.poses[ej.portada ?? ej.poses.length - 1]);
    });
  };
  pintar();

  app.querySelector('.buscar').addEventListener('input', (e) => { estado.q = e.target.value; pintar(); });
  app.querySelector('.chips').addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    estado.cat = b.dataset.cat;
    app.querySelectorAll('.chip').forEach((c) => c.classList.toggle('activo', c === b));
    pintar();
  });
  grilla.addEventListener('click', (e) => { if (e.target.closest('.tarjeta')) estado.scroll = scrollY; });
  app.querySelector('.btn-instalar').addEventListener('click', async () => {
    if (!instalar) return;
    instalar.prompt(); await instalar.userChoice; instalar = null;
    app.querySelector('.btn-instalar').hidden = true;
  });
  scrollTo(0, estado.scroll);
}

function vistaDetalle(ej) {
  document.title = `${ej.nombre} · Guía de ejercicios`;
  const esFav = favs.has(ej.id);
  app.innerHTML = `
    <header class="barra">
      <a class="volver" href="#/" aria-label="Volver">‹</a>
      <h1>${ej.nombre}</h1>
      <button class="fav${esFav ? ' on' : ''}" aria-pressed="${esFav}" aria-label="Favorito">★</button>
    </header>
    <main class="detalle">
      <div class="escena">${imagen(ej, 'grande')}</div>
      ${ej.imagen ? '' : `
      <div class="controles">
        <button data-a="play" class="principal">Pausa</button>
        <button data-a="ini">Inicio</button>
        <button data-a="fin">Final</button>
        <button data-a="vel">Lento</button>
      </div>`}
      <div class="datos">
        <div><span>Dosis</span><b>${ej.dosis}</b></div>
        <div><span>Nivel</span><b>${ej.nivel}</b></div>
        <div><span>Equipo</span><b>${ej.equipo}</b></div>
      </div>
      <p class="musculos"><b>Trabaja:</b> ${ej.musculos}</p>
      ${ej.tiempo ? `
      <section class="crono">
        <div class="reloj" aria-live="polite">${fmt(ej.tiempo)}</div>
        <button class="principal" data-t="go">Empezar ${ej.tiempo} s</button>
      </section>` : ''}
      <section><h2>Cómo hacerlo</h2><ol class="pasos">${ej.pasos.map((p) => `<li>${p}</li>`).join('')}</ol></section>
      <section><h2>Errores comunes</h2><ul class="errores">${ej.errores.map((p) => `<li>${p}</li>`).join('')}</ul></section>
      ${ej.variante ? `<section><h2>Variante</h2><p>${ej.variante}</p></section>` : ''}
      <section><h2>Respiración</h2><p>${ej.respiracion}</p></section>
    </main>`;
  scrollTo(0, 0);

  app.querySelector('.fav').addEventListener('click', (e) => {
    const on = !favs.has(ej.id);
    on ? favs.add(ej.id) : favs.delete(ej.id);
    guardarFavs();
    e.currentTarget.classList.toggle('on', on);
    e.currentTarget.setAttribute('aria-pressed', on);
  });

  const svg = app.querySelector('svg.grande');
  if (svg) {
    const btnPlay = app.querySelector('[data-a="play"]');
    const btnVel = app.querySelector('[data-a="vel"]');
    const fig = crearFigura(svg, ej, 'ancho');
    anim = animar(fig, ej, { alCambiar: (c) => { btnPlay.textContent = c.jugando ? 'Pausa' : 'Reproducir'; btnVel.classList.toggle('activo', c.vel < 1); } });
    if (menosMovimiento) anim.mostrar(ej.poses.length - 1);
    app.querySelector('.controles').addEventListener('click', (e) => {
      const a = e.target.closest('button')?.dataset.a;
      if (a === 'play') anim.jugando ? anim.pausa() : anim.play();
      if (a === 'ini') anim.mostrar(0);
      if (a === 'fin') anim.mostrar(ej.poses.length - 1);
      if (a === 'vel') { anim.velocidad(anim.vel < 1 ? 1 : 0.4); anim.play(); }
    });
  }

  const crono = app.querySelector('.crono');
  if (crono) {
    const reloj = crono.querySelector('.reloj');
    const btn = crono.querySelector('button');
    btn.addEventListener('click', () => {
      if (timer) { clearInterval(timer); timer = null; reloj.textContent = fmt(ej.tiempo); btn.textContent = `Empezar ${ej.tiempo} s`; crono.classList.remove('corriendo'); return; }
      const audio = crearAudio();
      const fin = Date.now() + ej.tiempo * 1000;
      btn.textContent = 'Detener';
      crono.classList.add('corriendo');
      timer = setInterval(() => {
        const resta = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
        reloj.textContent = fmt(resta);
        if (resta === 0) {
          clearInterval(timer); timer = null;
          crono.classList.remove('corriendo');
          btn.textContent = 'Otra vez';
          reloj.textContent = '¡Listo!';
          audio?.(); navigator.vibrate?.([200, 100, 200]);
        }
      }, 200);
    });
  }
}

function fmt(s) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

function crearAudio() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    return () => [0, 0.25, 0.5].forEach((d) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880; g.gain.value = 0.15;
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + d); o.stop(ctx.currentTime + d + 0.15);
    });
  } catch { return null; }
}

const esIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;

addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); instalar = e;
  const b = app.querySelector('.btn-instalar'); if (b) b.hidden = false;
});
addEventListener('hashchange', router);
router();

if ('serviceWorker' in navigator) {
  // Si llega una versión nueva del service worker, recarga sola una vez (sin "forzar").
  const habiaSW = !!navigator.serviceWorker.controller;
  let recargado = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (habiaSW && !recargado) { recargado = true; location.reload(); }
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
    .then((reg) => document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') reg.update();
    }))
    .catch(() => {});
}
