// Logica del mapa de /cartografia: dibujo SVG de Colombia, puntos agrupados, filtros,
// ficha, formulario y entrada con clave. Se ejecuta en el navegador (page.tsx).

type Punto = {
  id: string
  nombre: string
  tipo: string
  campo: string
  linea: string
  saberes: string
  aporta: string
  descripcion: string
  municipio: string
  barrio: string
  lat: number | null
  lon: number | null
  telefono: string
  correo: string
  web: string
  visibilidad: string
}

/** Contorno aproximado de Colombia (lon, lat). */
const COL: [number, number][] = [[-71.67,12.46],[-71.33,11.85],[-72.25,11.1],[-72.75,10.4],[-73.05,9.25],[-72.7,8.65],[-72.45,7.95],[-72.2,7.35],[-71.95,7.0],[-70.7,7.1],[-70.1,6.95],[-69.4,6.1],[-67.85,6.2],[-67.45,6.0],[-67.85,5.3],[-67.55,3.8],[-67.3,2.4],[-67.1,1.3],[-66.87,1.22],[-67.8,1.8],[-68.2,1.7],[-69.5,1.08],[-69.85,1.7],[-69.4,0.65],[-70.05,0.55],[-70.05,-0.15],[-69.45,-1.1],[-69.6,-2.4],[-69.95,-4.22],[-70.7,-3.8],[-71.6,-2.6],[-72.9,-2.45],[-73.6,-1.3],[-74.7,-0.35],[-75.25,-0.1],[-75.8,0.08],[-77.0,0.4],[-77.65,0.83],[-78.85,1.45],[-78.75,1.95],[-78.6,2.6],[-77.65,3.4],[-77.25,4.05],[-77.4,5.5],[-77.5,6.6],[-77.9,7.22],[-77.35,7.95],[-77.4,8.65],[-76.85,8.6],[-76.75,7.95],[-76.4,8.6],[-76.0,9.3],[-75.6,10.4],[-74.85,11.05],[-74.2,11.25],[-73.3,11.3],[-72.3,11.8]]

/** Municipios de referencia: [nombre, lat, lon, se ve siempre (1) o solo de cerca (0)]. */
const CITIES: [string, number, number, number][] = [["Bogotá",4.711,-74.072,1],["Medellín",6.247,-75.567,1],["Cali",3.451,-76.532,1],["Barranquilla",10.964,-74.796,1],["Cartagena",10.391,-75.479,1],["Bucaramanga",7.119,-73.123,1],["Cúcuta",7.894,-72.508,1],["Pasto",1.214,-77.278,1],["Villavicencio",4.142,-73.627,1],["Santa Marta",11.241,-74.205,0],["Pereira",4.813,-75.696,0],["Manizales",5.067,-75.517,0],["Armenia",4.534,-75.681,0],["Ibagué",4.438,-75.232,0],["Neiva",2.927,-75.282,0],["Popayán",2.444,-76.614,0],["Tunja",5.535,-73.367,0],["Montería",8.748,-75.881,0],["Sincelejo",9.304,-75.398,0],["Valledupar",10.463,-73.253,0],["Riohacha",11.544,-72.907,0],["Quibdó",5.692,-76.658,0],["Florencia",1.614,-75.606,0],["Mocoa",1.152,-76.652,0],["Yopal",5.337,-72.395,0],["Arauca",7.084,-70.759,0],["Leticia",-4.215,-69.94,1],["Buenaventura",3.882,-77.031,0],["Tumaco",1.799,-78.764,0],["Soacha",4.579,-74.217,0],["Chía",4.862,-74.059,0],["Zipaquirá",5.022,-74.004,0],["Fusagasugá",4.337,-74.364,0],["Girardot",4.303,-74.803,0],["Envigado",6.171,-75.587,0],["Rionegro",6.155,-75.374,0],["Guatapé",6.233,-75.158,0],["Palmira",3.539,-76.303,0],["Salento",4.637,-75.571,0],["Sogamoso",5.714,-72.934,0],["Duitama",5.827,-73.032,0],["Villa de Leyva",5.633,-73.524,0],["San Gil",6.555,-73.133,0],["Barichara",6.634,-73.223,0],["Mompox",9.242,-74.427,0]]

const CIDX: Record<string, [string, number, number, number]> = Object.fromEntries(CITIES.map((c) => [c[0], c]))
const COLORS: Record<string, string> = { Ambiental: 'var(--amb)', Artístico: 'var(--art)', Ambos: 'var(--both)' }

export function iniciarMapa(): () => void {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
  const val = (id: string) => ($(id) as HTMLInputElement).value.trim()
  const esc = (s: unknown) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

  // En desarrollo React monta dos veces: con esta señal se quitan los eventos al desmontar.
  const ac = new AbortController()
  const opt = { signal: ac.signal }
  let pts: Punto[] = []
  let sel: string | null = null
  let campo = ''
  const view = { cx: -73.3, cy: 4.2, k: 40 }
  const svg = $('map') as unknown as SVGSVGElement
  const box = $('mapbox')
  let clusters: { x: number; y: number; items: Punto[] }[] = []

  // ---------- Formulario: municipios y filtros ----------
  const mun = $<HTMLSelectElement>('mun')
  mun.innerHTML =
    CITIES.map((c) => c[0]).sort((a, b) => a.localeCompare(b, 'es')).map((n) => `<option>${esc(n)}</option>`).join('') +
    `<option value="__otro">Otro municipio</option>`
  mun.value = 'Bogotá'
  mun.onchange = () => { $('otroWrap').hidden = mun.value !== '__otro' }
  $('fCampo').innerHTML = ['', 'Ambiental', 'Artístico', 'Ambos']
    .map((c) => `<button type="button" class="chip" data-c="${c}" aria-pressed="${c === ''}">${c || 'Todos'}</button>`)
    .join('')
  $('fCampo').onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('.chip')
    if (!b) return
    campo = b.dataset.c ?? ''
    ;[...$('fCampo').children].forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
    render()
  }
  $('fText').oninput = render
  $('fMun').onchange = () => { render(); fitTo(filtered()) }

  // ---------- Geometria ----------
  function hash(s: string) {
    let h = 2166136261
    for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
    return (h >>> 0) / 4294967296
  }
  /** Ubicacion: la exacta si existe; si no, cerca del municipio (con un pequeno desvio estable). */
  function place(p: Punto): [number, number] | null {
    if (typeof p.lat === 'number' && typeof p.lon === 'number') return [p.lon, p.lat]
    const c = CIDX[p.municipio]
    if (!c) return null
    const a = hash(p.id) * 6.283
    const r = 0.012 + hash(p.id + 'r') * 0.03
    return [c[2] + Math.cos(a) * r, c[1] + Math.sin(a) * r]
  }
  function filtered() {
    const q = val('fText').toLowerCase()
    const m = val('fMun')
    return pts.filter(
      (p) =>
        (!campo || p.campo === campo) &&
        (!m || p.municipio === m) &&
        (!q || [p.nombre, p.linea, p.saberes, p.aporta, p.barrio, p.municipio, p.descripcion].join(' ').toLowerCase().includes(q))
    )
  }
  const proj = ([lon, lat]: [number, number]): [number, number] => [
    svg.clientWidth / 2 + (lon - view.cx) * view.k,
    svg.clientHeight / 2 - (lat - view.cy) * view.k,
  ]
  function fitTo(list: Punto[]) {
    const W = svg.clientWidth || 600
    const H = svg.clientHeight || 500
    let ll = list.map(place).filter(Boolean) as [number, number][]
    if (!ll.length) ll = COL
    let x0 = Math.min(...ll.map((p) => p[0])), x1 = Math.max(...ll.map((p) => p[0]))
    let y0 = Math.min(...ll.map((p) => p[1])), y1 = Math.max(...ll.map((p) => p[1]))
    const pad = Math.max(0.08, (x1 - x0) * 0.12)
    x0 -= pad; x1 += pad; y0 -= pad; y1 += pad
    view.cx = (x0 + x1) / 2
    view.cy = (y0 + y1) / 2
    view.k = Math.min(W / (x1 - x0), H / (y1 - y0), 600) // tope: siempre se ve algo de contexto
    draw()
  }
  function draw() {
    if (ac.signal.aborted) return
    const W = svg.clientWidth, H = svg.clientHeight
    if (!W) return
    const land = COL.map(proj).map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')
    const showAll = view.k > 110
    const cities = CITIES.filter((c) => c[3] || showAll)
      .map((c) => {
        const [x, y] = proj([c[2], c[1]])
        if (x < -50 || y < -20 || x > W + 50 || y > H + 20) return ''
        return `<circle cx="${x}" cy="${y}" r="2.5" fill="var(--landedge)"/><text x="${x + 6}" y="${y + 4}">${esc(c[0])}</text>`
      })
      .join('')
    clusters = []
    for (const p of filtered()) {
      const g = place(p)
      if (!g) continue
      const [x, y] = proj(g)
      const c = clusters.find((c) => Math.hypot(c.x - x, c.y - y) < 20)
      if (c) {
        c.items.push(p)
        c.x = (c.x * (c.items.length - 1) + x) / c.items.length
        c.y = (c.y * (c.items.length - 1) + y) / c.items.length
      } else clusters.push({ x, y, items: [p] })
    }
    const marks = clusters
      .map((c, i) => {
        if (c.items.length === 1) {
          const p = c.items[0], on = sel === p.id
          return `<g data-id="${esc(p.id)}" style="cursor:pointer"><circle cx="${c.x}" cy="${c.y}" r="${on ? 11 : 8}" fill="${COLORS[p.campo] || COLORS.Ambos}" stroke="#FBF8F3" stroke-width="${on ? 4 : 2.5}"/><title>${esc(p.nombre)}</title></g>`
        }
        const r = 12 + Math.min(10, Math.sqrt(c.items.length) * 3)
        const n: Record<string, number> = { Ambiental: 0, Artístico: 0, Ambos: 0 }
        c.items.forEach((p) => (n[p.campo] = (n[p.campo] || 0) + 1))
        let a0 = -Math.PI / 2, arcs = ''
        for (const k of Object.keys(n)) {
          if (!n[k]) continue
          const a1 = a0 + (n[k] / c.items.length) * 6.2832
          const big = a1 - a0 > Math.PI ? 1 : 0
          arcs +=
            n[k] === c.items.length
              ? `<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="none" stroke="${COLORS[k]}" stroke-width="6"/>`
              : `<path d="M${c.x + r * Math.cos(a0)},${c.y + r * Math.sin(a0)}A${r},${r} 0 ${big} 1 ${c.x + r * Math.cos(a1)},${c.y + r * Math.sin(a1)}" fill="none" stroke="${COLORS[k]}" stroke-width="6"/>`
          a0 = a1
        }
        return `<g data-cl="${i}" style="cursor:pointer"><circle cx="${c.x}" cy="${c.y}" r="${r}" fill="#FBF8F3"/>${arcs}<text x="${c.x}" y="${c.y + 5}" text-anchor="middle" style="fill:var(--bark);font-weight:500;font-size:14px;stroke-width:0">${c.items.length}</text></g>`
      })
      .join('')
    svg.innerHTML = `<polygon points="${land}" fill="var(--land)" stroke="var(--landedge)" stroke-width="1.5" stroke-linejoin="round"/>${cities}${marks}`
  }
  const ro = new ResizeObserver(draw)
  ro.observe(box)

  // ---------- Arrastrar y acercar ----------
  let drag: { x: number; y: number; cx: number; cy: number } | null = null
  let moved = false
  svg.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY, cx: view.cx, cy: view.cy }
    moved = false
    svg.setPointerCapture(e.pointerId)
  }, opt)
  svg.addEventListener('pointermove', (e) => {
    if (!drag) return
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y
    if (Math.abs(dx) + Math.abs(dy) > 4) moved = true
    view.cx = drag.cx - dx / view.k
    view.cy = drag.cy + dy / view.k
    if (moved) draw()
  }, opt)
  svg.addEventListener('pointerup', (e) => {
    drag = null
    if (moved) return
    // Con setPointerCapture el evento llega al svg: se busca el punto bajo el dedo.
    const bajo = document.elementFromPoint(e.clientX, e.clientY) as Element | null
    const g = bajo?.closest('g') as SVGGElement | null
    if (!g) return
    if (g.dataset.id) select(g.dataset.id)
    else {
      const c = clusters[Number(g.dataset.cl)]
      if (c) fitTo(c.items)
    }
  }, opt)
  svg.addEventListener('wheel', (e) => { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.3 : 1 / 1.3, e.offsetX, e.offsetY) }, { passive: false, signal: ac.signal })
  function zoomAt(f: number, px?: number, py?: number) {
    const W = svg.clientWidth, H = svg.clientHeight
    px ??= W / 2
    py ??= H / 2
    const lon = view.cx + (px - W / 2) / view.k
    const lat = view.cy - (py - H / 2) / view.k
    view.k = Math.max(15, Math.min(20000, view.k * f))
    view.cx = lon - (px - W / 2) / view.k
    view.cy = lat + (py - H / 2) / view.k
    draw()
  }
  $('zIn').onclick = () => zoomAt(1.6)
  $('zOut').onclick = () => zoomAt(1 / 1.6)
  $('zFit').onclick = () => fitTo(filtered())

  // ---------- Paneles ----------
  function show(which: 'list' | 'detail' | 'form') {
    $('panelList').hidden = which === 'form'
    $('panelDetail').hidden = which !== 'detail'
    $('panelForm').hidden = which !== 'form'
  }
  function select(id: string) {
    sel = id
    const p = pts.find((x) => x.id === id)
    if (!p) { sel = null; show('list'); render(); return }
    const rows = [
      ['Tipo', p.tipo],
      ['Línea', p.linea],
      ['Puede aportar', p.aporta],
      ['Lugar', [p.barrio, p.municipio].filter(Boolean).join(', ')],
      ['Teléfono', p.telefono],
      ['Correo', p.correo],
      ['Redes o web', p.web],
    ].filter((r) => r[1])
    const link = /^https?:\/\//.test(p.web || '') ? `<a href="${esc(p.web)}" target="_blank" rel="noopener">Abrir enlace</a>` : ''
    $('panelDetail').innerHTML =
      `<div class="foot"><span class="tag" style="background:${COLORS[p.campo]}">${esc(p.campo)}</span><button type="button" class="linkbtn" id="back">Volver a la lista</button></div>` +
      `<h2>${esc(p.nombre)}</h2>${p.descripcion ? `<p>${esc(p.descripcion)}</p>` : ''}` +
      (p.saberes ? `<div style="margin-top:12px">${saberesDe(p).map((s) => `<button type="button" class="saber" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div>` : '') +
      `<dl>${rows.map((r) => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>` +
      (link ? `<p style="margin-top:12px">${link}</p>` : '')
    $('back').onclick = () => { sel = null; show('list'); render() }
    // Tocar un saber muestra a todas las personas que lo tienen
    $('panelDetail').querySelectorAll<HTMLElement>('.saber').forEach((b) => (b.onclick = () => buscarSaber(b.dataset.s!)))
    show('detail')
    render()
  }
  const saberesDe = (p: Punto) => (p.saberes || '').split(',').map((s) => s.trim()).filter(Boolean)
  function buscarSaber(s: string) {
    ;($('fText') as HTMLInputElement).value = s
    sel = null
    show('list')
    render()
    fitTo(filtered())
  }
  /** Nube con los saberes más comunes del grupo (tocar uno filtra el mapa). */
  function pintarSaberes() {
    const cuenta = new Map<string, { nombre: string; n: number }>()
    for (const p of pts)
      for (const s of saberesDe(p)) {
        const k = s.toLowerCase()
        const c = cuenta.get(k) ?? { nombre: s, n: 0 }
        c.n++
        cuenta.set(k, c)
      }
    const top = [...cuenta.values()].sort((a, b) => b.n - a.n || a.nombre.localeCompare(b.nombre, 'es')).slice(0, 18)
    const cont = $('saberesTop')
    cont.hidden = !top.length
    cont.innerHTML =
      `<span class="st-title">Saberes del grupo</span>` +
      top.map((s) => `<button type="button" class="saber" data-s="${esc(s.nombre)}">${esc(s.nombre)}${s.n > 1 ? `<small>${s.n}</small>` : ''}</button>`).join('')
    cont.querySelectorAll<HTMLElement>('.saber').forEach((b) => (b.onclick = () => buscarSaber(b.dataset.s!)))
  }
  function render() {
    if (ac.signal.aborted) return
    pintarSaberes()
    $('sTotal').textContent = String(pts.length)
    ;(['Ambiental', 'Artístico', 'Ambos'] as const).forEach(
      (c, i) => ($(['sAmb', 'sArt', 'sBoth'][i]).textContent = String(pts.filter((p) => p.campo === c).length))
    )
    const muns = [...new Set(pts.map((p) => p.municipio).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'))
    $('sMun').textContent = String(muns.length)
    const fMun = $<HTMLSelectElement>('fMun'), cur = fMun.value
    fMun.innerHTML = `<option value="">Todos los municipios</option>` + muns.map((m) => `<option${m === cur ? ' selected' : ''}>${esc(m)}</option>`).join('')
    const list = filtered()
    $('list').innerHTML = list.length
      ? list
          .map(
            (p) =>
              `<button type="button" class="row${sel === p.id ? ' on' : ''}" data-id="${esc(p.id)}"><i style="background:${COLORS[p.campo]}"></i><span><b>${esc(p.nombre)}</b><span>${esc([p.linea, p.municipio].filter(Boolean).join(' · '))}</span></span></button>`
          )
          .join('')
      : `<p class="empty">${pts.length ? 'Ningún punto coincide con el filtro.' : 'Aún no hay puntos en el mapa. Registra el primero con el botón «Registrar un punto».'}</p>`
    draw()
  }
  $('list').onclick = (e) => {
    const r = (e.target as HTMLElement).closest<HTMLElement>('.row')
    if (!r?.dataset.id) return
    select(r.dataset.id)
    const p = pts.find((x) => x.id === r.dataset.id)
    if (p && view.k < 200) fitTo([p])
  }
  $('openForm').onclick = () => {
    show('form')
    $('formMsg').hidden = true
    $('nombre').focus()
    if (innerWidth < 1000) $('panelForm').scrollIntoView({ behavior: 'smooth' })
  }
  $('closeForm').onclick = () => show(sel ? 'detail' : 'list')

  function msg(t: string, err?: boolean) {
    const m = $('formMsg')
    m.hidden = false
    m.className = 'msg' + (err ? ' err' : '')
    m.textContent = t
  }
  $('form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const municipio = val('mun') === '__otro' ? val('otroMun') : val('mun')
    if (!val('nombre') || !val('linea') || !municipio) return msg('Faltan datos obligatorios: nombre, línea de trabajo y municipio.', true)
    let lat: number | null = null, lon: number | null = null
    if (val('coords')) {
      const m = val('coords').match(/(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)/)
      if (!m) return msg('La ubicación exacta debe ser dos números, como 4.6097, -74.0817.', true)
      lat = +m[1]; lon = +m[2]
      if (lat < -5 || lat > 14 || lon < -82 || lon > -66) return msg('Esa ubicación queda fuera de Colombia. Revisa los números.', true)
    }
    if (!CIDX[municipio] && lat === null) return msg('Para un municipio que no está en la lista, pega la ubicación exacta desde Google Maps.', true)
    if (!($('ok') as HTMLInputElement).checked) return msg('Para enviar, marca la autorización de uso de datos.', true)
    const datos = {
      nombre: val('nombre'), tipo: val('tipo'), campo: val('campo'), linea: val('linea'), descripcion: val('desc'),
      municipio, barrio: val('barrio'), saberes: val('saberes'),
      aporta: [...document.querySelectorAll<HTMLInputElement>('input[name=aporta]:checked')].map((x) => x.value), telefono: val('tel'), correo: val('mail'), web: val('web'),
      visibilidad: val('vis'), autoriza: true, lat, lon,
    }
    const send = $<HTMLButtonElement>('send')
    send.disabled = true
    try {
      const r = await fetch('/api/cartografia/puntos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) })
      const j = await r.json().catch(() => ({}))
      if (r.status === 401) { mostrarEntrada(j.error); return }
      if (!r.ok) return msg(j.error || 'No se pudo enviar. Intenta de nuevo.', true)
      ;($('form') as HTMLFormElement).reset()
      mun.value = 'Bogotá'
      $('otroWrap').hidden = true
      msg('¡Gracias! Tu punto quedó registrado. Aparecerá en el mapa en cuanto lo revisemos.')
    } catch {
      msg('No hay conexión. Revisa tu internet e intenta de nuevo.', true)
    } finally {
      send.disabled = false
    }
  }, opt)

  // ---------- Datos y entrada con clave ----------
  const note = $('note')
  function mostrarEntrada(texto?: string) {
    $('caMain').hidden = true
    $('caStats').hidden = true
    $('gate').hidden = false
    if (texto) { $('gateMsg').hidden = false; $('gateMsg').textContent = texto }
  }
  async function cargar() {
    try {
      const r = await fetch('/api/cartografia/puntos', { cache: 'no-store' })
      if (ac.signal.aborted) return // esta copia del mapa ya se desmontó
      if (r.status === 401) return mostrarEntrada()
      if (!r.ok) throw new Error()
      const j = await r.json()
      if (ac.signal.aborted) return
      pts = j.puntos
      $('gate').hidden = true
      $('caMain').hidden = false
      $('caStats').hidden = false
      $('status').textContent = j.publico ? 'Mapa público' : 'Mapa del grupo'
      note.hidden = pts.length > 0
      if (!pts.length) note.innerHTML = '<b>El mapa espera su primer punto</b><span>Registra a una persona, colectivo o lugar con el botón «Registrar un punto».</span>'
      requestAnimationFrame(() => { render(); fitTo(pts) })
    } catch {
      $('gate').hidden = true
      $('caMain').hidden = false
      note.hidden = false
      note.innerHTML = '<b>No se pudo cargar el mapa</b><span>Revisa tu conexión y vuelve a abrir la página.</span>'
    }
  }
  $('gateForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const btn = $<HTMLButtonElement>('gateBtn')
    btn.disabled = true
    $('gateMsg').hidden = true
    try {
      const r = await fetch('/api/cartografia/entrar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clave: val('gateClave') }) })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) { $('gateMsg').hidden = false; $('gateMsg').textContent = j.error || 'No se pudo entrar.'; return }
      ;($('gateClave') as HTMLInputElement).value = ''
      await cargar()
    } catch {
      $('gateMsg').hidden = false
      $('gateMsg').textContent = 'No hay conexión. Intenta de nuevo.'
    } finally {
      btn.disabled = false
    }
  }, opt)

  cargar()
  return () => { ac.abort(); ro.disconnect() }
}
