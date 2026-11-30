// Subpagina del Encuentro Semanal en el Parque Santa Helena.
// Mismo sistema visual que el home y /renacer-por-dentro (CSS + body como strings).

const WA_NUM = '573144114302'
const WA_MSG = encodeURIComponent(
  'Hola, quiero participar en el Encuentro de los miércoles en el Parque Santa Helena 🌿'
)
const WA_LINK = `https://wa.me/${WA_NUM}?text=${WA_MSG}`
const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Parque+Santa+Helena+Calle+147+con+Carrera+50+Bogot%C3%A1'
const MAPS_EMBED =
  'https://www.google.com/maps?q=Parque+Santa+Helena,+Calle+147+con+Carrera+50,+Bogot%C3%A1&output=embed'
const CAL_LINK =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' + encodeURIComponent('Encuentro de Salud, Naturaleza y Comunidad · Parque Santa Helena') +
  '&dates=20261202T060000/20261202T083000&ctz=America/Bogota' +
  '&recur=' + encodeURIComponent('RRULE:FREQ=WEEKLY;BYDAY=WE') +
  '&location=' + encodeURIComponent('Parque Santa Helena, Calle 147 con Cra 50, Bogotá') +
  '&details=' + encodeURIComponent('Entrada libre, sin costo. 6:00 Tai Chi y Kung Fu · 7:15 Círculo de palabra, charlas, medicina preventiva y minga del jardín. Más info: https://zanatte.com.co/santa-helena')

export const SH_CSS = `
  :root {
    --cream: #F7F3EE; --cream-deep: #EDE6D8; --sand: #D4C4A8; --stone: #B5A48A;
    --earth: #7A6A52; --bark: #3D2E20; --green: #2E7D32; --green-light: #4CAF50; --green-deep: #1F4D22;
    --gold: #C8A030; --gold-light: #E8D5A8;
    --font-serif: 'Cormorant Garamond', Georgia, serif; --font-sans: 'Jost', sans-serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: var(--font-sans); background: var(--cream); color: var(--bark); font-weight: 300; -webkit-font-smoothing: antialiased; }

  nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 18px 60px; display: flex; align-items: center; justify-content: space-between; background: rgba(247,243,238,0.96); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(181,164,138,0.3); }
  .nav-logo { font-family: var(--font-serif); font-size: 26px; font-weight: 400; color: var(--green); letter-spacing: 1px; text-decoration: none; }
  .nav-logo .dot { color: var(--gold); }
  .nav-right { display: flex; gap: 22px; align-items: center; }
  .nav-back { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: var(--earth); text-decoration: none; }
  .nav-cta { background: var(--green); color: #fff; padding: 10px 22px; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; text-decoration: none; border-radius: 2px; transition: background .3s; }
  .nav-cta:hover { background: #1B5E20; }

  /* HERO */
  .hero { min-height: 94vh; display: flex; align-items: center; justify-content: center; text-align: center; position: relative; overflow: hidden; padding: 150px 40px 90px; background: linear-gradient(180deg, #F7F3EE 0%, #EEF1E6 100%); }
  .hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 70% 20%, rgba(200,160,48,0.14) 0%, transparent 60%), radial-gradient(ellipse at 10% 90%, rgba(46,125,50,0.12) 0%, transparent 60%); }
  .hero-leaf { position: absolute; opacity: .09; pointer-events: none; }
  .hero-leaf.l1 { width: 360px; left: -90px; top: 120px; transform: rotate(-20deg); }
  .hero-leaf.l2 { width: 300px; right: -70px; bottom: 40px; transform: rotate(160deg); }
  .hero-content { position: relative; z-index: 1; max-width: 820px; }
  .hero-eyebrow { font-size: 11px; letter-spacing: 5px; text-transform: uppercase; color: var(--green); margin-bottom: 28px; display: block; }
  .hero-title { font-family: var(--font-serif); font-size: clamp(44px, 7vw, 84px); font-weight: 300; color: var(--bark); line-height: 1.02; }
  .hero-title em { font-style: italic; color: var(--green); }
  .hero-rule { width: 56px; height: 1px; background: var(--gold); margin: 30px auto; }
  .hero-sub { font-family: var(--font-serif); font-style: italic; font-size: clamp(19px, 2vw, 24px); color: var(--earth); line-height: 1.6; max-width: 640px; margin: 0 auto 36px; }
  .hero-chips { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-bottom: 40px; }
  .chip { font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; padding: 10px 18px; border: 1px solid var(--sand); border-radius: 40px; color: var(--bark); background: rgba(255,255,255,.5); }
  .chip.free { background: var(--gold); border-color: var(--gold); color: #fff; font-weight: 500; }
  .hero-btns { display: flex; gap: 18px; justify-content: center; flex-wrap: wrap; }
  .btn-primary { background: var(--bark); color: var(--cream); padding: 16px 36px; font-size: 12px; letter-spacing: 2.5px; text-transform: uppercase; text-decoration: none; border-radius: 2px; transition: all .3s; }
  .btn-primary:hover { background: var(--green); transform: translateY(-2px); }
  .btn-outline { border: 1px solid var(--sand); color: var(--earth); padding: 16px 36px; font-size: 12px; letter-spacing: 2.5px; text-transform: uppercase; text-decoration: none; border-radius: 2px; transition: all .3s; }
  .btn-outline:hover { border-color: var(--earth); color: var(--bark); }

  section { padding: 110px 60px; }
  .inner { max-width: 1100px; margin: 0 auto; }
  .center { text-align: center; }
  .section-label { font-size: 10px; letter-spacing: 5px; text-transform: uppercase; color: var(--green); margin-bottom: 18px; display: block; }
  .section-title { font-family: var(--font-serif); font-size: clamp(34px, 4vw, 52px); font-weight: 300; line-height: 1.12; color: var(--bark); margin-bottom: 22px; }
  .section-title em { font-style: italic; color: var(--green); }
  .lead { font-size: 16px; line-height: 1.9; color: var(--earth); max-width: 680px; }
  .center .lead { margin: 0 auto; }

  /* EL ESPACIO */
  .espacio { background: var(--cream); }
  .espacio-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 70px; align-items: center; }
  .espacio-text p { font-size: 16px; line-height: 1.9; color: var(--earth); margin-bottom: 18px; }
  .espacio-text p strong { color: var(--bark); font-weight: 500; }
  .pilares { display: flex; flex-direction: column; gap: 2px; }
  .pilar { background: var(--cream-deep); padding: 28px 30px; display: flex; gap: 20px; align-items: flex-start; }
  .pilar-n { font-family: var(--font-serif); font-style: italic; font-size: 30px; color: var(--gold); line-height: 1; width: 34px; flex-shrink: 0; }
  .pilar-title { font-family: var(--font-serif); font-size: 22px; color: var(--bark); margin-bottom: 4px; }
  .pilar-text { font-size: 14px; line-height: 1.7; color: var(--earth); }

  /* HORARIO */
  .horario { background: var(--green-deep); color: var(--cream); }
  .horario .section-label { color: var(--gold-light); }
  .horario .section-title { color: var(--cream); }
  .horario .section-title em { color: var(--gold-light); }
  .horario .lead { color: rgba(247,243,238,.75); }
  .timeline { max-width: 760px; margin: 60px auto 0; display: flex; flex-direction: column; }
  .t-row { display: grid; grid-template-columns: 170px 1fr; gap: 30px; padding: 28px 0; border-top: 1px solid rgba(232,213,168,.2); }
  .t-row:first-child { border-top: none; }
  .t-time { font-family: var(--font-serif); font-size: 26px; color: var(--gold-light); line-height: 1.2; }
  .t-title { font-family: var(--font-serif); font-size: 24px; color: var(--cream); margin-bottom: 6px; }
  .t-text { font-size: 15px; line-height: 1.75; color: rgba(247,243,238,.75); }
  .horario-note { text-align: center; margin-top: 44px; font-size: 14px; color: rgba(247,243,238,.7); line-height: 1.8; }
  .horario-note a { color: var(--gold-light); }

  /* PRACTICAS */
  .practicas { background: var(--cream-deep); }
  .practicas-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-top: 60px; }
  .practica { background: var(--cream); padding: 42px 32px; transition: background .3s; }
  .practica:hover { background: #fff; }
  .practica.wide { grid-column: span 2; }
  .practica-icon { width: 46px; height: 46px; margin-bottom: 20px; }
  .practica-tag { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: var(--gold); margin-bottom: 8px; display: block; }
  .practica-name { font-family: var(--font-serif); font-size: 26px; color: var(--bark); margin-bottom: 12px; line-height: 1.15; }
  .practica-desc { font-size: 14px; line-height: 1.85; color: var(--earth); margin-bottom: 14px; }
  .practica-list { list-style: none; display: flex; flex-direction: column; gap: 7px; }
  .practica-list li { font-size: 13.5px; color: var(--bark); padding-left: 16px; position: relative; line-height: 1.5; }
  .practica-list li::before { content: '—'; position: absolute; left: 0; color: var(--gold); }

  /* PARA QUIEN */
  .quien { background: var(--cream); }
  .quien-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; margin-top: 56px; }
  .quien-card { background: var(--cream-deep); padding: 36px 26px; text-align: center; }
  .quien-emoji { font-size: 30px; display: block; margin-bottom: 14px; }
  .quien-title { font-family: var(--font-serif); font-size: 20px; color: var(--bark); margin-bottom: 8px; }
  .quien-text { font-size: 13.5px; line-height: 1.7; color: var(--earth); }

  /* PRACTICO */
  .practico { background: var(--cream-deep); }
  .practico-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 48px; margin-top: 56px; }
  .practico-title { font-family: var(--font-serif); font-size: 22px; color: var(--green); margin-bottom: 16px; }
  .practico-list { display: flex; flex-direction: column; gap: 11px; }
  .practico-item { font-size: 14px; color: var(--bark); line-height: 1.6; padding-left: 16px; position: relative; }
  .practico-item::before { content: '—'; position: absolute; left: 0; color: var(--gold); }

  /* UBICACION */
  .ubicacion { background: var(--cream); }
  .ubicacion-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 60px; align-items: center; }
  .ubi-item { margin-bottom: 26px; }
  .ubi-label { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: var(--stone); margin-bottom: 6px; display: block; }
  .ubi-value { font-family: var(--font-serif); font-size: 24px; color: var(--bark); line-height: 1.3; }
  .ubi-btns { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 10px; }
  .map-wrap { border: 1px solid var(--sand); height: 380px; }
  .map-wrap iframe { width: 100%; height: 100%; border: 0; filter: saturate(.85); }

  /* CIERRE */
  .cierre { background: var(--green-deep); text-align: center; padding: 120px 40px; }
  .cierre-quote { font-family: var(--font-serif); font-style: italic; font-size: clamp(28px, 3.6vw, 46px); color: var(--cream); line-height: 1.3; max-width: 820px; margin: 0 auto 18px; font-weight: 300; }
  .cierre-sub { font-size: 14px; letter-spacing: 2px; text-transform: uppercase; color: var(--gold-light); margin-bottom: 44px; }
  .btn-wa { display: inline-flex; align-items: center; gap: 10px; background: #25D366; color: #fff; padding: 16px 34px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; text-decoration: none; border-radius: 2px; transition: transform .3s; }
  .btn-wa:hover { transform: translateY(-2px); }
  .btn-light { border: 1px solid rgba(232,213,168,.5); color: var(--gold-light); padding: 16px 34px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; text-decoration: none; border-radius: 2px; }
  .cierre-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

  footer { background: #0D0A08; padding: 36px 60px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; }
  .footer-brand { font-family: var(--font-serif); font-size: 22px; color: var(--green); text-decoration: none; }
  .footer-copy { font-size: 12px; color: rgba(247,243,238,0.3); letter-spacing: 1px; }
  .footer-links { display: flex; gap: 28px; }
  .footer-links a { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: rgba(247,243,238,0.4); text-decoration: none; }
  .footer-links a:hover { color: rgba(247,243,238,0.8); }

  .fade-in { opacity: 0; transform: translateY(30px); transition: opacity .8s ease, transform .8s ease; }
  .fade-in.visible { opacity: 1; transform: none; }

  @media (max-width: 900px) {
    nav { padding: 14px 22px; } .nav-back { display: none; }
    section { padding: 80px 24px; }
    .espacio-grid, .ubicacion-grid { grid-template-columns: 1fr; gap: 44px; }
    .practicas-grid { grid-template-columns: 1fr 1fr; } .practica.wide { grid-column: span 2; }
    .quien-grid { grid-template-columns: 1fr 1fr; }
    .practico-grid { grid-template-columns: 1fr; gap: 36px; }
    footer { flex-direction: column; text-align: center; padding: 32px 24px; }
  }
  @media (max-width: 600px) {
    .hero { padding: 120px 22px 70px; }
    .practicas-grid, .quien-grid { grid-template-columns: 1fr; } .practica.wide { grid-column: span 1; }
    .t-row { grid-template-columns: 1fr; gap: 6px; }
    .map-wrap { height: 300px; }
    .btn-primary, .btn-outline, .btn-wa, .btn-light { width: 100%; justify-content: center; text-align: center; }
  }
`

const LEAF = `<svg viewBox="0 0 100 100"><path d="M50 95 C20 70 10 40 30 10 C55 25 85 45 50 95Z" fill="#2E7D32"/><path d="M50 95 C42 65 35 40 30 10" stroke="#F7F3EE" stroke-width="1.5" fill="none"/></svg>`

export const SH_BODY = `
<nav>
  <a href="/" class="nav-logo">Ż<span class="dot">anatte</span></a>
  <div class="nav-right">
    <a href="/" class="nav-back">← Inicio</a>
    <a href="${WA_LINK}" class="nav-cta" target="_blank" rel="noopener">Quiero ir</a>
  </div>
</nav>

<section class="hero">
  <div class="hero-leaf l1">${LEAF}</div>
  <div class="hero-leaf l2">${LEAF}</div>
  <div class="hero-content">
    <span class="hero-eyebrow">Parque Santa Helena · Reserva Forestal Urbana · Bogotá</span>
    <h1 class="hero-title">Encuentro semanal<br>de <em>salud, naturaleza</em><br>y comunidad</h1>
    <div class="hero-rule"></div>
    <p class="hero-sub">Cada miércoles, al amanecer, nos reunimos entre los árboles para mover el cuerpo, conversar con calma y cuidar juntos el lugar que nos cuida.</p>
    <div class="hero-chips">
      <span class="chip">Todos los miércoles</span>
      <span class="chip">6:00 a 8:30 a. m.</span>
      <span class="chip free">Entrada libre · Sin costo</span>
    </div>
    <div class="hero-btns">
      <a href="${WA_LINK}" class="btn-primary" target="_blank" rel="noopener">Confirmar asistencia</a>
      <a href="#ubicacion" class="btn-outline">Cómo llegar</a>
    </div>
  </div>
</section>

<section class="espacio">
  <div class="inner espacio-grid">
    <div class="espacio-text fade-in">
      <span class="section-label">El espacio</span>
      <h2 class="section-title">Un lugar para <em>volver</em><br>al cuerpo y a la tierra.</h2>
      <p>El Encuentro es un espacio abierto que une tres cosas que la ciudad suele separar: <strong>el movimiento consciente, la conversación en comunidad y el cuidado de la naturaleza.</strong></p>
      <p>Lo hacemos en el Parque Santa Helena, una reserva forestal urbana que también es nuestra aula: aquí practicamos, aprendemos y sembramos. No necesitas experiencia, ni pertenecer a ninguna tradición o creencia. Cada quien llega como es y toma lo que le sirve.</p>
      <p>Es gratuito porque creemos que la salud, el aire limpio y la palabra compartida no deberían tener precio.</p>
    </div>
    <div class="pilares fade-in">
      <div class="pilar"><span class="pilar-n">i</span><div><div class="pilar-title">Cuerpo en movimiento</div><p class="pilar-text">Tai Chi y Kung Fu para despertar la energía, ganar equilibrio y empezar el día presente.</p></div></div>
      <div class="pilar"><span class="pilar-n">ii</span><div><div class="pilar-title">Comunidad en diálogo</div><p class="pilar-text">Un círculo donde la escucha vale tanto como la palabra, y donde todos los saberes cuentan.</p></div></div>
      <div class="pilar"><span class="pilar-n">iii</span><div><div class="pilar-title">Naturaleza viva</div><p class="pilar-text">Aprender sobre el entorno y cuidarlo con las manos, sembrando un jardín para los polinizadores.</p></div></div>
    </div>
  </div>
</section>

<section class="horario" id="horario">
  <div class="inner center fade-in">
    <span class="section-label">Cómo es una mañana</span>
    <h2 class="section-title">Dos momentos,<br><em>una misma intención.</em></h2>
    <p class="lead">Puedes venir a todo el encuentro o solo a una parte. Lo importante es llegar.</p>
  </div>
  <div class="timeline fade-in">
    <div class="t-row">
      <div class="t-time">6:00 – 7:15<br><span style="font-size:15px;letter-spacing:2px;text-transform:uppercase;font-family:var(--font-sans)">a. m.</span></div>
      <div><div class="t-title">Tai Chi y Kung Fu</div><p class="t-text">Calentamiento, respiración y práctica guiada. Movimientos lentos y fluidos del Tai Chi, y bases del Kung Fu para fortalecer el cuerpo, la postura y la concentración. Cada quien a su ritmo.</p></div>
    </div>
    <div class="t-row">
      <div class="t-time">7:15 – 8:30<br><span style="font-size:15px;letter-spacing:2px;text-transform:uppercase;font-family:var(--font-sans)">a. m.</span></div>
      <div><div class="t-title">Círculo, charlas y minga</div><p class="t-text">Nos sentamos en círculo a compartir. Según el día, hay una charla de cuidado ambiental o de medicina preventiva, y cerramos con la minga en el jardín polinizador: sembrar, regar, deshierbar y cuidar.</p></div>
    </div>
  </div>
  <p class="horario-note fade-in">¿Quieres que te llegue el recordatorio? <a href="${CAL_LINK}" target="_blank" rel="noopener">Agrégalo a tu calendario →</a></p>
</section>

<section class="practicas" id="practicas">
  <div class="inner">
    <div class="center fade-in">
      <span class="section-label">Lo que hacemos</span>
      <h2 class="section-title">Cinco prácticas para<br><em>cuidarnos entre todos.</em></h2>
    </div>
    <div class="practicas-grid">
      <div class="practica fade-in">
        <svg class="practica-icon" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="#3D2E20" stroke-width="2"/><path d="M24 4 a10 10 0 0 1 0 20 a10 10 0 0 0 0 20 a20 20 0 0 1 0 -40Z" fill="#3D2E20"/><circle cx="24" cy="14" r="3" fill="#F7F3EE"/><circle cx="24" cy="34" r="3" fill="#3D2E20"/></svg>
        <span class="practica-tag">6:00 a. m.</span>
        <div class="practica-name">Tai Chi y Kung Fu</div>
        <p class="practica-desc">Artes tradicionales chinas que unen movimiento, respiración y atención. Trabajamos el equilibrio, la flexibilidad y la energía vital.</p>
        <ul class="practica-list"><li>Respiración y calentamiento articular</li><li>Formas lentas de Tai Chi</li><li>Posturas y bases de Kung Fu</li></ul>
      </div>
      <div class="practica fade-in">
        <svg class="practica-icon" viewBox="0 0 48 48"><circle cx="12" cy="30" r="5" fill="none" stroke="#7A6A52" stroke-width="2"/><circle cx="24" cy="34" r="5" fill="none" stroke="#7A6A52" stroke-width="2"/><circle cx="36" cy="30" r="5" fill="none" stroke="#7A6A52" stroke-width="2"/><rect x="16" y="4" width="18" height="12" rx="4" fill="#C8A030" opacity=".8"/><path d="M21 16 l-2 5 6-5" fill="#C8A030" opacity=".8"/></svg>
        <span class="practica-tag">7:15 a. m.</span>
        <div class="practica-name">Círculo de palabra</div>
        <p class="practica-desc">Un espacio para compartir saberes, experiencias y reflexiones. Hablamos desde el corazón y escuchamos sin juzgar.</p>
        <ul class="practica-list"><li>Escucha atenta y respetuosa</li><li>Todas las voces y creencias caben</li><li>Hablar es opcional: escuchar también es participar</li></ul>
      </div>
      <div class="practica fade-in">
        <svg class="practica-icon" viewBox="0 0 48 48"><path d="M24 44 V20" stroke="#2E7D32" stroke-width="2"/><path d="M24 26 C12 26 8 16 8 8 C18 8 24 14 24 26Z" fill="#2E7D32" opacity=".75"/><path d="M24 22 C34 22 40 14 40 6 C30 6 24 12 24 22Z" fill="#4CAF50" opacity=".6"/></svg>
        <span class="practica-tag">Charla</span>
        <div class="practica-name">Cuidado ambiental</div>
        <p class="practica-desc">Conocer, valorar y proteger nuestro entorno natural. La reserva es un ecosistema vivo en plena ciudad, y entenderlo es el primer paso para cuidarlo.</p>
        <ul class="practica-list"><li>Flora, fauna y agua de la reserva</li><li>Hábitos sostenibles en casa</li><li>Residuos, compost y consumo consciente</li></ul>
      </div>
      <div class="practica fade-in">
        <svg class="practica-icon" viewBox="0 0 48 48"><path d="M6 24 h36 a18 16 0 0 1 -36 0Z" fill="none" stroke="#7A6A52" stroke-width="2"/><path d="M30 22 L42 6" stroke="#3D2E20" stroke-width="3" stroke-linecap="round"/><path d="M14 22 C12 14 16 10 22 10 C22 16 18 20 14 22Z" fill="#2E7D32" opacity=".75"/></svg>
        <span class="practica-tag">Charla</span>
        <div class="practica-name">Medicina preventiva</div>
        <p class="practica-desc">Hábitos, alimentación, plantas medicinales y salud integral. Herramientas sencillas para cuidar tu salud antes de enfermar.</p>
        <ul class="practica-list"><li>Alimentación consciente</li><li>Plantas medicinales y su uso responsable</li><li>Descanso, emociones y equilibrio</li></ul>
      </div>
      <div class="practica wide fade-in">
        <svg class="practica-icon" viewBox="0 0 48 48"><path d="M6 40 h36" stroke="#7A6A52" stroke-width="2"/><path d="M24 40 V24" stroke="#2E7D32" stroke-width="2"/><path d="M24 30 C16 30 12 24 12 18 C20 18 24 22 24 30Z" fill="#2E7D32" opacity=".75"/><path d="M24 26 C30 26 34 20 34 14 C28 14 24 18 24 26Z" fill="#4CAF50" opacity=".6"/><circle cx="38" cy="10" r="4" fill="#C8A030"/><path d="M34 8 l-4 -3 M42 8 l4 -3" stroke="#3D2E20" stroke-width="1.5"/></svg>
        <span class="practica-tag">Cierre de la mañana</span>
        <div class="practica-name">Minga por el Jardín Polinizador</div>
        <p class="practica-desc">La minga es una tradición andina de trabajo colectivo: muchas manos haciendo algo por el bien común. Juntos cuidamos un jardín que sirve de alimento y refugio para abejas, colibríes, mariposas y otros polinizadores, fundamentales para la vida.</p>
        <ul class="practica-list"><li>Siembra y mantenimiento del jardín</li><li>Riego, deshierbe y abono</li><li>Refugio para la biodiversidad de la reserva</li></ul>
      </div>
    </div>
  </div>
</section>

<section class="quien">
  <div class="inner center">
    <div class="fade-in">
      <span class="section-label">Para quién es</span>
      <h2 class="section-title">Para <em>cualquier persona</em><br>que quiera llegar.</h2>
    </div>
    <div class="quien-grid">
      <div class="quien-card fade-in"><span class="quien-emoji">🌱</span><div class="quien-title">Sin experiencia</div><p class="quien-text">No necesitas saber Tai Chi ni haber meditado nunca. Empezamos desde lo básico.</p></div>
      <div class="quien-card fade-in"><span class="quien-emoji">👵</span><div class="quien-title">Todas las edades</div><p class="quien-text">Los movimientos se adaptan a cada cuerpo. Jóvenes, adultos y personas mayores.</p></div>
      <div class="quien-card fade-in"><span class="quien-emoji">🤝</span><div class="quien-title">Todas las creencias</div><p class="quien-text">Un espacio respetuoso y sin dogmas. Lo que nos une es el cuidado.</p></div>
      <div class="quien-card fade-in"><span class="quien-emoji">🏡</span><div class="quien-title">Vecinos y visitantes</div><p class="quien-text">Si vives cerca o vienes de lejos, eres bienvenido. Trae a quien quieras.</p></div>
    </div>
  </div>
</section>

<section class="practico">
  <div class="inner">
    <div class="center fade-in">
      <span class="section-label">Antes de venir</span>
      <h2 class="section-title">Lo que necesitas <em>saber.</em></h2>
    </div>
    <div class="practico-grid">
      <div class="fade-in">
        <div class="practico-title">Qué traer</div>
        <div class="practico-list">
          <div class="practico-item">Ropa cómoda y zapatos para moverte</div>
          <div class="practico-item">Abrigo: las mañanas en Bogotá son frías</div>
          <div class="practico-item">Agua para hidratarte</div>
          <div class="practico-item">Si quieres, una toalla o tapete para sentarte en el círculo</div>
        </div>
      </div>
      <div class="fade-in">
        <div class="practico-title">Para la minga</div>
        <div class="practico-list">
          <div class="practico-item">Guantes de jardinería, si tienes</div>
          <div class="practico-item">Semillas o plántulas para compartir, si quieres</div>
          <div class="practico-item">Ropa que se pueda ensuciar</div>
          <div class="practico-item">Ganas de meter las manos en la tierra</div>
        </div>
      </div>
      <div class="fade-in">
        <div class="practico-title">Bueno saber</div>
        <div class="practico-list">
          <div class="practico-item">La entrada es libre y no tiene costo</div>
          <div class="practico-item">No necesitas inscribirte; avisarnos por WhatsApp nos ayuda a organizarnos</div>
          <div class="practico-item">Puedes llegar a las 7:15 si solo vienes al círculo</div>
          <div class="practico-item">Si tienes una condición de salud, muévete dentro de tus límites</div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="ubicacion" id="ubicacion">
  <div class="inner ubicacion-grid">
    <div class="fade-in">
      <span class="section-label">Dónde nos vemos</span>
      <h2 class="section-title">Parque <em>Santa Helena</em></h2>
      <div class="ubi-item"><span class="ubi-label">Lugar</span><div class="ubi-value">Reserva Forestal Urbana<br>Parque Santa Helena</div></div>
      <div class="ubi-item"><span class="ubi-label">Dirección</span><div class="ubi-value">Calle 147 con Cra 50, Bogotá</div></div>
      <div class="ubi-item"><span class="ubi-label">Cuándo</span><div class="ubi-value">Todos los miércoles · 6:00 a 8:30 a. m.</div></div>
      <div class="ubi-btns">
        <a href="${MAPS_LINK}" class="btn-primary" target="_blank" rel="noopener">Abrir en Google Maps</a>
        <a href="${CAL_LINK}" class="btn-outline" target="_blank" rel="noopener">Agregar al calendario</a>
      </div>
    </div>
    <div class="map-wrap fade-in">
      <iframe src="${MAPS_EMBED}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa Parque Santa Helena"></iframe>
    </div>
  </div>
</section>

<section class="cierre">
  <p class="cierre-quote fade-in">Cuerpo en movimiento, comunidad en diálogo y naturaleza viva.</p>
  <p class="cierre-sub fade-in">Te esperamos el miércoles · Entrada libre</p>
  <div class="cierre-btns fade-in">
    <a href="${WA_LINK}" class="btn-wa" target="_blank" rel="noopener">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      Escríbenos por WhatsApp
    </a>
    <a href="https://www.instagram.com/zanatte.co" class="btn-light" target="_blank" rel="noopener">Síguenos @zanatte.co</a>
  </div>
</section>

<footer>
  <a href="/" class="footer-brand">Żanatte</a>
  <span class="footer-copy">© 2026 Zanatte · Bogotá, Colombia</span>
  <div class="footer-links">
    <a href="/">Inicio</a>
    <a href="/#terapias">Terapias</a>
    <a href="https://www.instagram.com/zanatte.co" target="_blank" rel="noopener">Instagram</a>
  </div>
</footer>
`
