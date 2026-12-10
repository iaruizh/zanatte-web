import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { asegurarTabla } from '@/lib/cartografia'

// Protegido por middleware.ts (usuario y clave del admin).
export const dynamic = 'force-dynamic'

const COLS = ['nombre', 'tipo', 'campo', 'linea', 'saberes', 'aporta', 'descripcion', 'barrio', 'municipio', 'lat', 'lon', 'telefono', 'correo', 'web', 'visibilidad', 'estado', 'creado'] as const

// ?formato=csv descarga todos los puntos (cualquier estado).
export async function GET(request: NextRequest) {
  await asegurarTabla()
  const filas = (await sql`SELECT * FROM carto_puntos ORDER BY creado DESC`) as Record<string, unknown>[]
  if (request.nextUrl.searchParams.get('formato') !== 'csv') return NextResponse.json({ puntos: filas })
  const q = (s: unknown) => `"${String(s instanceof Date ? s.toISOString() : (s ?? '')).replace(/"/g, '""')}"`
  const csv = '\uFEFF' + COLS.join(',') + '\n' + filas.map((f) => COLS.map((c) => q(f[c])).join(',')).join('\n')
  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="cartografia-puntos.csv"',
    },
  })
}

// Cambiar estado: { id, estado: 'aprobado' | 'oculto' | 'pendiente' }
export async function PATCH(request: NextRequest) {
  const { id, estado } = (await request.json().catch(() => ({}))) as { id?: string; estado?: string }
  if (!id || !['aprobado', 'oculto', 'pendiente'].includes(estado ?? '')) {
    return NextResponse.json({ error: 'Datos no válidos' }, { status: 400 })
  }
  await sql`UPDATE carto_puntos SET estado = ${estado}, revisado = now() WHERE id = ${id}`
  return NextResponse.json({ ok: true })
}

// Borrar definitivamente (por ejemplo, cuando la persona pide que se borren sus datos).
export async function DELETE(request: NextRequest) {
  const { id } = (await request.json().catch(() => ({}))) as { id?: string }
  if (!id) return NextResponse.json({ error: 'Falta id' }, { status: 400 })
  await sql`DELETE FROM carto_puntos WHERE id = ${id}`
  return NextResponse.json({ ok: true })
}
