import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { asegurarTabla, COOKIE_ACCESO, esPublico, tieneAcceso, validarPunto } from '@/lib/cartografia'

export const dynamic = 'force-dynamic'

// Puntos aprobados. Mientras el mapa es del grupo se ven todos; en modo publico solo los "Público".
export async function GET(request: NextRequest) {
  if (!tieneAcceso(request.cookies.get(COOKIE_ACCESO)?.value)) {
    return NextResponse.json({ error: 'acceso' }, { status: 401 })
  }
  await asegurarTabla()
  const puntos = esPublico()
    ? await sql`SELECT id, nombre, tipo, campo, linea, saberes, aporta, descripcion, municipio, barrio, lat, lon, telefono, correo, web, visibilidad, creado
                FROM carto_puntos WHERE estado = 'aprobado' AND visibilidad = 'Público' ORDER BY creado DESC`
    : await sql`SELECT id, nombre, tipo, campo, linea, saberes, aporta, descripcion, municipio, barrio, lat, lon, telefono, correo, web, visibilidad, creado
                FROM carto_puntos WHERE estado = 'aprobado' ORDER BY creado DESC`
  return NextResponse.json({ puntos, publico: esPublico() })
}

// Registro de un punto nuevo: queda "pendiente" hasta que se apruebe en /admin/cartografia.
export async function POST(request: NextRequest) {
  if (!tieneAcceso(request.cookies.get(COOKIE_ACCESO)?.value)) {
    return NextResponse.json({ error: 'Tu acceso venció. Vuelve a escribir la clave del grupo.' }, { status: 401 })
  }
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  if (!body) return NextResponse.json({ error: 'Datos no válidos.' }, { status: 400 })
  const v = validarPunto(body)
  if ('error' in v) return NextResponse.json({ error: v.error }, { status: 400 })
  const p = v.punto
  await asegurarTabla()
  const [fila] = await sql`
    INSERT INTO carto_puntos (nombre, tipo, campo, linea, saberes, aporta, descripcion, municipio, barrio, lat, lon, telefono, correo, web, visibilidad, autoriza)
    VALUES (${p.nombre}, ${p.tipo}, ${p.campo}, ${p.linea}, ${p.saberes}, ${p.aporta}, ${p.descripcion}, ${p.municipio}, ${p.barrio}, ${p.lat}, ${p.lon},
            ${p.telefono}, ${p.correo}, ${p.web}, ${p.visibilidad}, true)
    RETURNING id`
  return NextResponse.json({ ok: true, id: fila.id })
}
