// Subpagina "Cartografia Ambiental y Artistica": mapa colaborativo de Colombia.
// Mismo sistema visual que el home, /sala-virtual y /santa-helena (CSS + body como strings).
// La logica del mapa esta en mapa.ts; los datos en /api/cartografia (tabla carto_puntos).

export const CA_CSS = `
  :root {
    --cream: #F7F3EE; --cream-deep: #EDE6D8; --sand: #D4C4A8; --stone: #B5A48A;
    --earth: #7A6A52; --bark: #3D2E20; --green: #2E7D32; --green-deep: #1F4D22;
    --gold: #C8A030; --gold-light: #E8D5A8;
    --font-serif: 'Cormorant Garamond', Georgia, serif; --font-sans: 'Jost', sans-serif;
    /* colores de los puntos */
    --amb: #2E7D32; --art: #9C3D5A; --both: #C8A030;
    --land: #EFE7D8; --landedge: #C9B896;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; min-width: 0; }
  body { font-family: var(--font-sans); background: var(--cream); color: var(--bark); font-weight: 300; -webkit-font-smoothing: antialiased; }
  button, select, input, textarea { font: inherit; color: inherit; }

  nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 18px 60px; display: flex; align-items: center; justify-content: space-between; background: rgba(247,243,238,0.96); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(181,164,138,0.3); }
  .nav-logo { font-family: var(--font-serif); font-size: 26px; font-weight: 400; color: var(--green); letter-spacing: 1px; text-decoration: none; }
  .nav-logo .dot { color: var(--gold); }
  .nav-back { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: var(--earth); text-decoration: none; }

  .ca-head { padding: 130px 60px 34px; background: linear-gradient(180deg, var(--cream-deep) 0%, var(--cream) 100%); }
  .ca-head-in { max-width: 1320px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 26px 48px; align-items: flex-end; justify-content: space-between; }
  .label { font-size: 10px; letter-spacing: 5px; text-transform: uppercase; color: var(--green); margin-bottom: 14px; display: block; font-weight: 400; }
  .ca-title { font-family: var(--font-serif); font-size: clamp(38px, 5vw, 64px); font-weight: 300; line-height: 1.04; color: var(--bark); }
  .ca-title em { font-style: italic; color: var(--green); }
  .ca-lead { margin-top: 16px; font-size: 16px; line-height: 1.8; color: var(--earth); max-width: 560px; }
  .stats { display: flex; flex-wrap: wrap; gap: 12px 30px; align-items: flex-end; }
  .stat b { display: block; font-family: var(--font-serif); font-size: 42px; font-weight: 400; line-height: 1; color: var(--bark); font-variant-numeric: tabular-nums; }
  .stat span { font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: var(--earth); white-space: nowrap; }
  .dotc { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 6px; vertical-align: 1px; }

  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; background: var(--green); color: #fff; border: 0; padding: 15px 28px; font-size: 12px; font-weight: 400; letter-spacing: 2.5px; text-transform: uppercase; border-radius: 2px; cursor: pointer; min-height: 48px; transition: background .3s, transform .3s; }
  .btn:hover { background: #1B5E20; }
  .btn:disabled { opacity: .6; cursor: default; }
  .btn-gold { background: var(--gold); color: #1A1410; }
  .btn-gold:hover { background: #D8B040; }
  .linkbtn { background: none; border: 0; padding: 0; color: var(--earth); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; font-size: 13px; }

  main.ca-main { max-width: 1320px; margin: 0 auto; padding: 0 60px 90px; display: grid; grid-template-columns: minmax(0,1fr) 390px; gap: 22px; }
  .mapbox { position: relative; border: 1px solid rgba(181,164,138,.45); border-radius: 4px; overflow: hidden; min-height: 640px; background: #FBF8F3; }
  .mapbox svg { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; cursor: grab; }
  .mapbox svg:active { cursor: grabbing; }
  .mapbox svg text { paint-order: stroke; stroke: #FBF8F3; stroke-width: 4px; font-size: 13px; fill: var(--earth); font-family: var(--font-sans); }
  .zoom { position: absolute; right: 12px; top: 12px; display: flex; flex-direction: column; gap: 6px; }
  .zoom button { width: 42px; height: 42px; border-radius: 3px; border: 1px solid rgba(181,164,138,.6); background: var(--cream); font-size: 20px; cursor: pointer; color: var(--bark); }
  .legend { position: absolute; left: 12px; bottom: 12px; display: flex; flex-wrap: wrap; gap: 6px 16px; background: rgba(247,243,238,.92); padding: 9px 14px; border-radius: 3px; font-size: 13px; color: var(--earth); }
  .note { position: absolute; left: 50%; top: 44%; transform: translate(-50%,-50%); background: var(--cream); border: 1px solid rgba(181,164,138,.5); border-radius: 4px; padding: 20px 24px; text-align: center; max-width: 320px; font-size: 14px; color: var(--earth); line-height: 1.6; }
  .note b { display: block; font-family: var(--font-serif); font-size: 23px; font-weight: 400; color: var(--bark); margin-bottom: 4px; }

  aside { display: flex; flex-direction: column; gap: 14px; }
  .card { background: var(--cream-deep); border-radius: 4px; padding: 20px; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .chip { border: 1px solid rgba(181,164,138,.7); background: var(--cream); border-radius: 40px; padding: 7px 14px; cursor: pointer; font-size: 13px; min-height: 36px; color: var(--bark); }
  .chip[aria-pressed=true] { background: var(--green); color: #fff; border-color: var(--green); }
  .ca-in, .ca-sel, .ca-ta { width: 100%; font-size: 16px; padding: 11px 13px; border: 1px solid var(--sand); border-radius: 3px; background: #FFFDF9; color: var(--bark); font-weight: 300; }
  .ca-ta { min-height: 84px; resize: vertical; }
  .ca-in:focus, .ca-sel:focus, .ca-ta:focus { outline: 2px solid rgba(46,125,50,.35); border-color: var(--green); }
  .filters { display: grid; gap: 10px; }
  .list { display: grid; gap: 2px; max-height: 470px; overflow: auto; margin: 12px -8px 0; }
  .row { display: grid; grid-template-columns: 14px minmax(0,1fr); gap: 10px; align-items: start; padding: 10px 8px; border-radius: 3px; cursor: pointer; text-align: left; border: 0; background: none; width: 100%; }
  .row:hover, .row.on { background: rgba(46,125,50,.09); }
  .row i { width: 11px; height: 11px; border-radius: 50%; margin-top: 7px; }
  .row b { display: block; font-weight: 500; color: var(--bark); }
  .row span span { font-size: 13px; color: var(--earth); }
  .empty { color: var(--earth); font-size: 14px; padding: 8px 0; line-height: 1.6; }
  .detail h2 { font-family: var(--font-serif); font-weight: 400; font-size: 32px; line-height: 1.1; margin: 10px 0 6px; color: var(--bark); }
  .detail p { color: var(--earth); line-height: 1.7; font-size: 15px; }
  .tag { display: inline-block; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #fff; border-radius: 40px; padding: 4px 12px; }
  .detail dl { display: grid; grid-template-columns: auto minmax(0,1fr); gap: 7px 14px; font-size: 14px; margin-top: 14px; }
  .detail dt { color: var(--earth); }
  .detail dd { margin: 0; overflow-wrap: anywhere; color: var(--bark); }
  .detail a { color: var(--green); }
  .foot { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; font-size: 13px; color: var(--earth); }

  form.ca-form { display: grid; gap: 14px; }
  .ca-form h3 { font-family: var(--font-serif); font-size: 26px; font-weight: 400; color: var(--bark); }
  .ca-form label { display: grid; gap: 6px; font-size: 13px; font-weight: 400; color: var(--bark); }
  .ca-form label small { font-weight: 300; color: var(--earth); line-height: 1.5; }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .check { display: flex !important; gap: 10px; align-items: flex-start; font-weight: 300 !important; line-height: 1.6; color: var(--earth) !important; }
  .check input { width: 20px; height: 20px; margin-top: 2px; flex: none; accent-color: var(--green); }
  .aportes { border: 0; display: grid; gap: 6px; }
  .aportes legend { font-size: 13px; font-weight: 400; color: var(--bark); margin-bottom: 6px; }
  .saberes-top { margin-top: 14px; }
  .saberes-top .st-title { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: var(--earth); margin-bottom: 8px; display: block; }
  .saber { display: inline-block; font-size: 12.5px; padding: 4px 11px; margin: 0 5px 6px 0; border-radius: 40px; background: rgba(200,160,48,.16); color: #6E5418; border: 0; cursor: pointer; }
  .saber:hover { background: rgba(200,160,48,.3); }
  .saber small { opacity: .7; margin-left: 4px; }
  .msg { font-size: 14px; padding: 12px 14px; border-radius: 3px; background: rgba(46,125,50,.12); color: var(--green-deep); line-height: 1.6; }
  .msg.err { background: rgba(156,61,90,.12); color: #7A2E45; }

  /* Entrada con clave */
  .gate { max-width: 1320px; margin: 0 auto; padding: 0 60px 100px; }
  .gate-card { max-width: 520px; margin: 10px auto 0; background: var(--cream-deep); padding: 44px 40px; text-align: center; border-radius: 4px; }
  .gate-card .gate-title { font-family: var(--font-serif); font-size: 30px; font-weight: 400; color: var(--bark); margin-bottom: 10px; }
  .gate-card p { font-size: 15px; line-height: 1.8; color: var(--earth); margin-bottom: 22px; }
  .gate-form { display: grid; gap: 12px; }
  .gate-ayuda { margin-top: 18px; font-size: 13px !important; margin-bottom: 0 !important; }
  .gate-ayuda a { color: var(--green); }

  footer { background: #0D0A08; padding: 36px 60px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; }
  .footer-brand { font-family: var(--font-serif); font-size: 22px; color: var(--green); text-decoration: none; }
  .footer-copy { font-size: 12px; color: rgba(247,243,238,0.3); letter-spacing: 1px; }
  .footer-links { display: flex; gap: 28px; }
  .footer-links a { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: rgba(247,243,238,0.4); text-decoration: none; }

  [hidden] { display: none !important; }

  @media (max-width: 1000px) {
    nav { padding: 14px 22px; }
    .ca-head { padding: 104px 22px 26px; }
    main.ca-main { grid-template-columns: minmax(0,1fr); padding: 0 16px 60px; }
    .mapbox { min-height: min(64svh, 540px); }
    .list { max-height: none; }
    .gate { padding: 0 16px 70px; }
    .gate-card { padding: 34px 22px; }
    footer { flex-direction: column; text-align: center; padding: 32px 24px; }
  }
  @media (max-width: 440px) { .two { grid-template-columns: 1fr; } .stat b { font-size: 34px; } }
`

const APORTES = ['Enseñar o tallerear', 'Intercambiar saberes', 'Ofrecer un espacio', 'Colaborar en proyectos', 'Vender o emprender']
const APORTES_HTML = APORTES.map((a) => `<label class="check"><input type="checkbox" name="aporta" value="${a}"><span>${a}</span></label>`).join('')

const WA_AYUDA = `https://wa.me/573144114302?text=${encodeURIComponent('Hola, quiero participar en la Cartografía Ambiental y Artística de Zanatte 🌱')}`

export const CA_BODY = `
<nav>
  <a href="/" class="nav-logo">Ż<span class="dot">anatte</span></a>
  <a href="/" class="nav-back">← Inicio</a>
</nav>

<header class="ca-head">
  <div class="ca-head-in">
    <div>
      <span class="label">Cartografía · Zanatte</span>
      <h1 class="ca-title">Cartografía <em>Ambiental<br>y Artística</em></h1>
      <p class="ca-lead">Personas, colectivos y lugares que cuidan el territorio y crean desde él. Registra tu punto y comparte tus saberes: así sabemos qué sabe hacer cada quien y cómo podemos tejer juntos.</p>
    </div>
    <div class="stats" id="caStats" hidden>
      <div class="stat"><b id="sTotal">0</b><span>puntos</span></div>
      <div class="stat"><b id="sAmb">0</b><span><i class="dotc" style="background:var(--amb)"></i>ambientales</span></div>
      <div class="stat"><b id="sArt">0</b><span><i class="dotc" style="background:var(--art)"></i>artísticos</span></div>
      <div class="stat"><b id="sBoth">0</b><span><i class="dotc" style="background:var(--both)"></i>ambos</span></div>
      <div class="stat"><b id="sMun">0</b><span>municipios</span></div>
      <button class="btn btn-gold" id="openForm" type="button">Registrar un punto</button>
    </div>
  </div>
</header>

<section class="gate" id="gate" hidden>
  <div class="gate-card">
    <div class="gate-title">Un mapa en construcción</div>
    <p>Por ahora esta cartografía es solo para el grupo. Escribe la clave que compartimos para ver el mapa y registrar tu punto.</p>
    <form class="gate-form" id="gateForm">
      <input class="ca-in" id="gateClave" type="password" placeholder="Clave del grupo" autocomplete="current-password" required>
      <button class="btn" type="submit" id="gateBtn">Entrar al mapa</button>
      <div id="gateMsg" class="msg err" hidden></div>
    </form>
    <p class="gate-ayuda">¿No tienes la clave? <a href="${WA_AYUDA}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a></p>
  </div>
</section>

<main class="ca-main" id="caMain" hidden>
  <div class="mapbox" id="mapbox">
    <svg id="map" role="img" aria-label="Mapa de Colombia con los puntos registrados"></svg>
    <div class="zoom"><button id="zIn" type="button" aria-label="Acercar">+</button><button id="zOut" type="button" aria-label="Alejar">−</button><button id="zFit" type="button" aria-label="Ver todo" style="font-size:15px">⤢</button></div>
    <div class="legend"><span><i class="dotc" style="background:var(--amb)"></i>Ambiental</span><span><i class="dotc" style="background:var(--art)"></i>Artístico</span><span><i class="dotc" style="background:var(--both)"></i>Ambos</span></div>
    <div class="note" id="note"><b>Cargando el mapa…</b><span>Un momento.</span></div>
  </div>

  <aside>
    <div class="card" id="panelList">
      <div class="filters">
        <div class="chips" id="fCampo"></div>
        <input class="ca-in" id="fText" type="search" placeholder="Buscar por nombre, saber, línea o barrio">
        <select class="ca-sel" id="fMun" aria-label="Municipio"><option value="">Todos los municipios</option></select>
      </div>
      <div class="saberes-top" id="saberesTop" hidden></div>
      <div class="list" id="list"></div>
    </div>
    <div class="card detail" id="panelDetail" hidden></div>
    <div class="card" id="panelForm" hidden>
      <form class="ca-form" id="form" novalidate>
        <div class="foot"><h3>Registrar un punto</h3><button type="button" class="linkbtn" id="closeForm">Cancelar</button></div>
        <label>Nombre de la persona, colectivo o lugar *<input class="ca-in" id="nombre" required maxlength="120"></label>
        <div class="two">
          <label>¿Qué es? *<select class="ca-sel" id="tipo"><option>Persona</option><option>Colectivo</option><option>Organización</option><option>Lugar</option></select></label>
          <label>Campo *<select class="ca-sel" id="campo"><option>Ambiental</option><option>Artístico</option><option>Ambos</option></select></label>
        </div>
        <label>Línea de trabajo *<small>Por ejemplo: huerta urbana, muralismo, reciclaje, teatro</small><input class="ca-in" id="linea" required maxlength="120"></label>
        <label>Saberes, habilidades o artes<small>Lo que sabes hacer y podrías compartir. Sepáralos con comas, por ejemplo: tejido, huerta, guitarra, fotografía, cocina tradicional</small><input class="ca-in" id="saberes" maxlength="600" placeholder="tejido, huerta, guitarra"></label>
        <fieldset class="aportes"><legend>¿Cómo te gustaría aportar al grupo?</legend>
          ${APORTES_HTML}
        </fieldset>
        <label>Qué hacen, en pocas palabras<textarea class="ca-ta" id="desc" maxlength="600"></textarea></label>
        <div class="two">
          <label>Municipio *<select class="ca-sel" id="mun"></select></label>
          <label>Barrio o vereda<input class="ca-in" id="barrio" maxlength="80"></label>
        </div>
        <label id="otroWrap" hidden>Nombre del municipio *<input class="ca-in" id="otroMun" maxlength="80"></label>
        <label>Ubicación exacta<small>Opcional. En Google Maps, mantén presionado el lugar y copia los números, por ejemplo 4.6097, -74.0817</small><input class="ca-in" id="coords" inputmode="decimal" placeholder="4.6097, -74.0817"></label>
        <div class="two">
          <label>Teléfono<input class="ca-in" id="tel" inputmode="tel" maxlength="30"></label>
          <label>Correo<input class="ca-in" id="mail" type="email" maxlength="100"></label>
        </div>
        <label>Redes o página web<input class="ca-in" id="web" maxlength="160"></label>
        <label>¿Quién puede ver tu punto?<select class="ca-sel" id="vis"><option>Solo el grupo</option><option>Público</option></select><small>«Público» significa que aparecerá cuando el mapa se abra a todas las personas.</small></label>
        <label class="check"><input type="checkbox" id="ok"><span>Autorizo el uso de estos datos para esta cartografía, según la Ley 1581 de 2012. Puedo pedir que se borren cuando quiera. *</span></label>
        <div id="formMsg" hidden></div>
        <button class="btn" type="submit" id="send">Enviar mi punto</button>
      </form>
    </div>
    <div class="foot"><span id="status"></span><a class="linkbtn" href="${WA_AYUDA}" target="_blank" rel="noopener">¿Dudas? WhatsApp</a></div>
  </aside>
</main>

<footer>
  <a href="/" class="footer-brand">Żanatte</a>
  <span class="footer-copy">© 2026 Zanatte · Colombia</span>
  <div class="footer-links"><a href="/">Inicio</a><a href="https://www.instagram.com/zanatte.co" target="_blank" rel="noopener">Instagram</a></div>
</footer>
`
