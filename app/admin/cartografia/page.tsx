import { sql } from '@/lib/db'
import { asegurarTabla, type Punto } from '@/lib/cartografia'
import CartografiaAdmin from './CartografiaAdmin'

// Protegido por middleware.ts (mismo usuario y clave del admin de reservas).
export const dynamic = 'force-dynamic'

export default async function CartografiaAdminPage() {
  await asegurarTabla()
  const filas = (await sql`
    SELECT id, nombre, tipo, campo, linea, saberes, aporta, descripcion, municipio, barrio, lat, lon,
           telefono, correo, web, visibilidad, estado, creado
    FROM carto_puntos ORDER BY creado DESC
  `) as Punto[]
  const puntos = filas.map((p) => ({ ...p, creado: new Date(p.creado).toISOString() }))
  return <CartografiaAdmin puntos={puntos} />
}
