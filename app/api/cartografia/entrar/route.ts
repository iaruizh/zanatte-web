import { NextRequest, NextResponse } from 'next/server'
import { claveCorrecta, COOKIE_ACCESO, tokenAcceso } from '@/lib/cartografia'

// Recibe la clave del grupo y, si es correcta, deja una cookie para no volver a pedirla.
export async function POST(request: NextRequest) {
  const { clave } = (await request.json().catch(() => ({}))) as { clave?: string }
  if (!process.env.CARTO_CLAVE) {
    return NextResponse.json({ error: 'La clave del grupo aún no está configurada.' }, { status: 503 })
  }
  if (typeof clave !== 'string' || !claveCorrecta(clave)) {
    return NextResponse.json({ error: 'Esa clave no es correcta.' }, { status: 401 })
  }
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE_ACCESO, tokenAcceso(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 180, // 6 meses
  })
  return res
}
