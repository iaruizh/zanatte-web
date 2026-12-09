// Subpagina "Sala Virtual": meditaciones en linea por Jitsi Meet.
// Mismo sistema visual que el home y /santa-helena (CSS + body como strings).
//
// ============================================================
//  ZONA EDITABLE — cambia aqui el nombre de la sala y el horario
// ============================================================

/** Nombre fijo de la sala en meet.jit.si. Largo y dificil de adivinar.
 *  Si lo cambias, avisa al grupo: el enlace viejo deja de servir. */
export const SALA_JITSI = 'ZanatteSalaVirtual-xkgL8HnbZ5eu64'

/** Horario de las meditaciones virtuales (hora de Colombia).
 *  dias: 0 = domingo, 1 = lunes ... 6 = sabado.
 *  inicio / fin en formato 24 h 'HH:MM'. Puedes agregar o quitar filas. */
export const HORARIO: { nombre: string; detalle: string; dias: number[]; inicio: string; fin: string }[] = [
  {
    nombre: 'Meditación nocturna',
    detalle: 'Lunes a viernes',
    dias: [1, 2, 3, 4, 5],
    inicio: '21:30',
    fin: '22:15',
  },
]

/** Nota pequena bajo el horario (dejala vacia '' para no mostrar nada). */
export const NOTA_HORARIO = 'Hora de Colombia. Puedes entrar desde 10 minutos antes.'

// ============================================================

const WA_NUM = '573144114302'
const WA_MSG = encodeURIComponent('Hola, tengo problemas para entrar a la Sala Virtual de meditación de Zanatte 🙏')
const WA_LINK = `https://wa.me/${WA_NUM}?text=${WA_MSG}`

// Al entrar: microfono silenciado, camara apagada (cada quien la enciende si quiere)
// y pantalla previa para escribir el nombre. disableDeepLinking evita que en el
// celular obligue a instalar la app: se puede entrar desde el navegador.
const CONFIG =
  '#config.startWithAudioMuted=true' +
  '&config.startWithVideoMuted=true' +
  '&config.prejoinConfig.enabled=true' +
  '&config.subject=' + encodeURIComponent('"Meditación · Zanatte"')
export const SALA_URL = `https://meet.jit.si/${SALA_JITSI}${CONFIG}&config.disableDeepLinking=true`
export const SALA_URL_APP = `https://meet.jit.si/${SALA_JITSI}${CONFIG}`

const ampm = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`
}

const FILAS_HORARIO = HORARIO.map(
  (s) => `
    <div class="h-row">
      <div class="h-time">${ampm(s.inicio)}<span>a ${ampm(s.fin)}</span></div>
      <div><div class="h-title">${s.nombre}</div><p class="h-text">${s.detalle}</p></div>
    </div>`
).join('')

export const SV_CSS = `
  :root {
    --cream: #F7F3EE; --cream-deep: #EDE6D8; --sand: #D4C4A8; --stone: #B5A48A;
    --earth: #7A6A52; --bark: #3D2E20; --green: #2E7D32; --green-light: #4CAF50; --green-deep: #1F4D22;
    --gold: #C8A030; --gold-light: #E8D5A8; --night: #141B2E;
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
  .hero { min-height: 92vh; display: flex; align-items: center; justify-content: center; text-align: center; position: relative; overflow: hidden; padding: 150px 40px 90px; background: linear-gradient(170deg, #1a2e1a 0%, #1A1E2C 55%, var(--night) 100%); color: var(--cream); }
  .hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 35%, rgba(200,160,48,0.16) 0%, transparent 55%), radial-gradient(ellipse at 15% 90%, rgba(46,125,50,0.18) 0%, transparent 60%); }
  .stars { position: absolute; inset: 0; pointer-events: none; opacity: .5; background-image: radial-gradient(1px 1px at 12% 22%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 78% 14%, #fff 50%, transparent 51%), radial-gradient(1.5px 1.5px at 64% 38%, #E8D5A8 50%, transparent 51%), radial-gradient(1px 1px at 30% 70%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 88% 62%, #fff 50%, transparent 51%), radial-gradient(1.5px 1.5px at 45% 12%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 6% 52%, #E8D5A8 50%, transparent 51%); }
  .hero-content { position: relative; z-index: 1; max-width: 780px; }
  .hero-eyebrow { font-size: 11px; letter-spacing: 5px; text-transform: uppercase; color: var(--gold-light); margin-bottom: 28px; display: block; }
  .hero-title { font-family: var(--font-serif); font-size: clamp(46px, 7vw, 86px); font-weight: 300; line-height: 1.02; }
  .hero-title em { font-style: italic; color: var(--gold-light); }
  .hero-rule { width: 56px; height: 1px; background: var(--gold); margin: 30px auto; }
  .hero-sub { font-family: var(--font-serif); font-style: italic; font-size: clamp(19px, 2vw, 24px); color: rgba(247,243,238,.8); line-height: 1.6; max-width: 620px; margin: 0 auto 30px; }
  .estado { display: inline-flex; align-items: center; gap: 10px; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; padding: 10px 18px; border: 1px solid rgba(232,213,168,.35); border-radius: 40px; color: var(--gold-light); margin-bottom: 34px; background: rgba(255,255,255,.04); }
  .estado .pulso { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); }
  .estado.en-curso { border-color: rgba(76,175,80,.6); color: #C8E6C9; }
  .estado.en-curso .pulso { background: var(--green-light); animation: pulso 1.6s ease-in-out infinite; }
  @keyframes pulso { 0%,100% { box-shadow: 0 0 0 0 rgba(76,175,80,.6); } 50% { box-shadow: 0 0 0 7px rgba(76,175,80,0); } }

  .btn-entrar { display: inline-flex; align-items: center; justify-content: center; gap: 12px; background: var(--gold); color: #1A1410; padding: 22px 46px; font-size: 14px; font-weight: 500; letter-spacing: 3px; text-transform: uppercase; text-decoration: none; border-radius: 3px; transition: transform .3s, background .3s; box-shadow: 0 10px 30px rgba(200,160,48,.25); }
  .btn-entrar:hover { background: #D8B040; transform: translateY(-2px); }
  .btn-entrar svg { flex-shrink: 0; }
  .hero-alt { margin-top: 18px; font-size: 13px; color: rgba(247,243,238,.6); line-height: 1.7; }
  .hero-alt a { color: var(--gold-light); }

  section { padding: 110px 60px; }
  .inner { max-width: 1100px; margin: 0 auto; }
  .center { text-align: center; }
  .section-label { font-size: 10px; letter-spacing: 5px; text-transform: uppercase; color: var(--green); margin-bottom: 18px; display: block; }
  .section-title { font-family: var(--font-serif); font-size: clamp(34px, 4vw, 52px); font-weight: 300; line-height: 1.12; color: var(--bark); margin-bottom: 22px; }
  .section-title em { font-style: italic; color: var(--green); }
  .lead { font-size: 16px; line-height: 1.9; color: var(--earth); max-width: 680px; }
  .center .lead { margin: 0 auto; }

  /* BIENVENIDA */
  .bienvenida { background: var(--cream); }
  .bienvenida p.lead + p.lead { margin-top: 18px; }

  /* HORARIO */
  .horario { background: var(--green-deep); color: var(--cream); }
  .horario .section-label { color: var(--gold-light); }
  .horario .section-title { color: var(--cream); }
  .horario .section-title em { color: var(--gold-light); }
  .h-list { max-width: 680px; margin: 50px auto 0; }
  .h-row { display: grid; grid-template-columns: 190px 1fr; gap: 30px; padding: 26px 0; border-top: 1px solid rgba(232,213,168,.2); align-items: center; }
  .h-row:first-child { border-top: none; }
  .h-time { font-family: var(--font-serif); font-size: 30px; color: var(--gold-light); line-height: 1.15; }
  .h-time span { display: block; font-family: var(--font-sans); font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: rgba(247,243,238,.55); margin-top: 4px; }
  .h-title { font-family: var(--font-serif); font-size: 26px; color: var(--cream); margin-bottom: 4px; }
  .h-text { font-size: 15px; color: rgba(247,243,238,.75); }
  .h-nota { text-align: center; margin-top: 36px; font-size: 14px; color: rgba(247,243,238,.65); }

  /* ANTES DE ENTRAR */
  .antes { background: var(--cream-deep); }
  .antes-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; margin-top: 56px; }
  .antes-card { background: var(--cream); padding: 36px 26px; text-align: center; }
  .antes-emoji { font-size: 30px; display: block; margin-bottom: 14px; }
  .antes-title { font-family: var(--font-serif); font-size: 21px; color: var(--bark); margin-bottom: 8px; }
  .antes-text { font-size: 13.5px; line-height: 1.7; color: var(--earth); }

  /* COMO ENTRAR */
  .pasos { background: var(--cream); }
  .pasos-list { max-width: 720px; margin: 50px auto 0; counter-reset: paso; display: flex; flex-direction: column; gap: 2px; }
  .paso { background: var(--cream-deep); padding: 24px 28px 24px 84px; position: relative; font-size: 15px; line-height: 1.75; color: var(--earth); }
  .paso strong { color: var(--bark); font-weight: 500; }
  .paso::before { counter-increment: paso; content: counter(paso); position: absolute; left: 28px; top: 20px; font-family: var(--font-serif); font-style: italic; font-size: 32px; color: var(--gold); line-height: 1; }

  /* CIERRE */
  .cierre { background: var(--night); text-align: center; padding: 110px 40px; }
  .cierre-quote { font-family: var(--font-serif); font-style: italic; font-size: clamp(28px, 3.6vw, 44px); color: var(--cream); line-height: 1.3; max-width: 780px; margin: 0 auto 40px; font-weight: 300; }
  .cierre-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
  .ayuda { margin-top: 56px; padding-top: 40px; border-top: 1px solid rgba(232,213,168,.15); max-width: 620px; margin-left: auto; margin-right: auto; }
  .ayuda-title { font-family: var(--font-serif); font-size: 24px; color: var(--gold-light); margin-bottom: 10px; }
  .ayuda-text { font-size: 14px; line-height: 1.8; color: rgba(247,243,238,.65); margin-bottom: 24px; }
  .btn-wa { display: inline-flex; align-items: center; gap: 10px; background: #25D366; color: #fff; padding: 16px 34px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; text-decoration: none; border-radius: 2px; transition: transform .3s; }
  .btn-wa:hover { transform: translateY(-2px); }

  footer { background: #0D0A08; padding: 36px 60px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; }
  .footer-brand { font-family: var(--font-serif); font-size: 22px; color: var(--green); text-decoration: none; }
  .footer-copy { font-size: 12px; color: rgba(247,243,238,0.3); letter-spacing: 1px; }
  .footer-links { display: flex; gap: 28px; flex-wrap: wrap; justify-content: center; }
  .footer-links a { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: rgba(247,243,238,0.4); text-decoration: none; }
  .footer-links a:hover { color: rgba(247,243,238,0.8); }

  .fade-in { opacity: 0; transform: translateY(30px); transition: opacity .8s ease, transform .8s ease; }
  .fade-in.visible { opacity: 1; transform: none; }

  @media (max-width: 900px) {
    nav { padding: 14px 22px; } .nav-back { display: none; }
    section { padding: 80px 24px; }
    .antes-grid { grid-template-columns: 1fr 1fr; }
    footer { flex-direction: column; text-align: center; padding: 32px 24px; }
  }
  @media (max-width: 600px) {
    .hero { padding: 120px 22px 70px; min-height: 88vh; }
    .btn-entrar { width: 100%; padding: 22px 20px; }
    .btn-wa { width: 100%; justify-content: center; }
    .antes-grid { grid-template-columns: 1fr; }
    .h-row { grid-template-columns: 1fr; gap: 8px; text-align: center; }
    .paso { padding: 64px 22px 22px; } .paso::before { left: 22px; top: 20px; }
  }
`

const ICONO_VIDEO = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10.5 22 7v10l-6-3.5"/></svg>`
const ICONO_WA = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`

const BOTON_ENTRAR = `<a href="${SALA_URL}" class="btn-entrar" target="_blank" rel="noopener">${ICONO_VIDEO} Entrar a la meditación</a>`

export const SV_BODY = `
<nav>
  <a href="/" class="nav-logo">Ż<span class="dot">anatte</span></a>
  <div class="nav-right">
    <a href="/" class="nav-back">← Inicio</a>
    <a href="${SALA_URL}" class="nav-cta" target="_blank" rel="noopener">Entrar</a>
  </div>
</nav>

<section class="hero">
  <div class="stars"></div>
  <div class="hero-content">
    <span class="hero-eyebrow">Sala Virtual · Meditación en línea</span>
    <h1 class="hero-title">Un espacio para<br><em>respirar juntos,</em><br>estés donde estés</h1>
    <div class="hero-rule"></div>
    <p class="hero-sub">Bienvenido, bienvenida. Aquí nos encontramos en silencio y en presencia, cada quien desde su casa, para meditar en comunidad.</p>
    <div class="estado" id="sv-estado"><span class="pulso"></span><span id="sv-estado-txt">Meditación nocturna · lunes a viernes</span></div>
    <div>${BOTON_ENTRAR}</div>
    <p class="hero-alt">La sala tiene contraseña: la compartimos solo por el grupo de WhatsApp.<br>¿Prefieres la app? <a href="${SALA_URL_APP}" target="_blank" rel="noopener">Abrir en Jitsi Meet</a></p>
  </div>
</section>

<section class="bienvenida">
  <div class="inner center fade-in">
    <span class="section-label">Bienvenida</span>
    <h2 class="section-title">Llega tal como <em>eres.</em></h2>
    <p class="lead">Este es un espacio abierto, sin dogmas ni exigencias. No importa tu camino, tu tradición o si es la primera vez que meditas: lo que nos une es la intención de detenernos, respirar y reconectar con lo esencial.</p>
    <p class="lead">Puedes participar en silencio, con la cámara apagada si así lo prefieres. Tu sola presencia ya suma al círculo.</p>
  </div>
</section>

<section class="horario" id="horario">
  <div class="inner center fade-in">
    <span class="section-label">Horario</span>
    <h2 class="section-title">Cuándo nos <em>encontramos.</em></h2>
  </div>
  <div class="h-list fade-in">${FILAS_HORARIO}
  </div>
  ${NOTA_HORARIO ? `<p class="h-nota fade-in">${NOTA_HORARIO}</p>` : ''}
</section>

<section class="antes" id="antes">
  <div class="inner center">
    <div class="fade-in">
      <span class="section-label">Antes de entrar</span>
      <h2 class="section-title">Prepara tu <em>espacio.</em></h2>
    </div>
    <div class="antes-grid">
      <div class="antes-card fade-in"><span class="antes-emoji">🕯️</span><div class="antes-title">Un lugar tranquilo</div><p class="antes-text">Busca un rincón donde nadie te interrumpa. Una luz suave o una vela ayudan.</p></div>
      <div class="antes-card fade-in"><span class="antes-emoji">🎧</span><div class="antes-title">Usa audífonos</div><p class="antes-text">Escucharás mejor la guía y evitarás eco para los demás.</p></div>
      <div class="antes-card fade-in"><span class="antes-emoji">🔇</span><div class="antes-title">Micrófono en silencio</div><p class="antes-text">Entrarás con el micrófono apagado. Déjalo así para cuidar el silencio del grupo.</p></div>
      <div class="antes-card fade-in"><span class="antes-emoji">🔋</span><div class="antes-title">Batería y conexión</div><p class="antes-text">Conecta el cargador y, si puedes, usa wifi. Entra unos minutos antes.</p></div>
    </div>
  </div>
</section>

<section class="pasos" id="como-entrar">
  <div class="inner center fade-in">
    <span class="section-label">Cómo entrar</span>
    <h2 class="section-title">Tres pasos <em>sencillos.</em></h2>
  </div>
  <div class="pasos-list fade-in">
    <div class="paso">Toca <strong>“Entrar a la meditación”</strong>. Se abrirá la sala en una pestaña nueva. Si el navegador lo pide, <strong>permite el micrófono y la cámara</strong> (puedes dejarlos apagados).</div>
    <div class="paso">Escribe <strong>tu nombre</strong> y toca <strong>“Unirse”</strong>. Si la meditación aún no ha empezado, espera un momento: la sala se abre cuando llega quien guía.</div>
    <div class="paso">Escribe la <strong>contraseña</strong> que compartimos en el grupo de WhatsApp. Si ves un mensaje de <strong>sala de espera</strong>, quédate ahí: en un momento te damos paso.</div>
  </div>
</section>

<section class="cierre">
  <p class="cierre-quote fade-in">Respira. Ya estás aquí.</p>
  <div class="cierre-btns fade-in">${BOTON_ENTRAR}</div>
  <div class="ayuda fade-in">
    <div class="ayuda-title">¿Problemas para conectarte?</div>
    <p class="ayuda-text">Si la sala no abre, no escuchas o no recuerdas la contraseña, escríbenos y te ayudamos a entrar.</p>
    <a href="${WA_LINK}" class="btn-wa" target="_blank" rel="noopener">${ICONO_WA} Pedir ayuda por WhatsApp</a>
  </div>
</section>

<footer>
  <a href="/" class="footer-brand">Żanatte</a>
  <span class="footer-copy">© 2026 Zanatte · Bogotá, Colombia</span>
  <div class="footer-links">
    <a href="/">Inicio</a>
    <a href="https://www.instagram.com/zanatte.co" target="_blank" rel="noopener">Instagram</a>
  </div>
</footer>
`
