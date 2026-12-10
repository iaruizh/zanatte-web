import { createHmac, timingSafeEqual } from 'crypto'
import { sql } from '@/lib/db'

// Cartografia Ambiental y Artistica (subseccion /cartografia).
//
// Variables de entorno (Vercel → Settings → Environment Variables):
//   CARTO_CLAVE    clave que el grupo escribe para entrar. Si se cambia, todos deben volver a escribirla.
//   CARTO_PUBLICO  pon "1" cuando el mapa se abra al publico: ya no pide clave y solo muestra
//                  los puntos aprobados marcados "Público".

export const CAMPOS = ['Ambiental', 'Artístico', 'Ambos'] as const
export const TIPOS = ['Persona', 'Colectivo', 'Organización', 'Lugar'] as const
export const VISIBILIDADES = ['Solo el grupo', 'Público'] as const
/** Formas en que cada quien puede aportar al grupo (se pueden marcar varias). */
export const APORTES = ['Enseñar o tallerear', 'Intercambiar saberes', 'Ofrecer un espacio', 'Colaborar en proyectos', 'Vender o emprender'] as const
export type EstadoPunto = 'pendiente' | 'aprobado' | 'oculto'

export interface Punto {
  id: string
  nombre: string
  tipo: string
  campo: string
  linea: string
  saberes: string // separados por coma: «tejido, huerta, guitarra»
  aporta: string // separados por « · »
  descripcion: string
  municipio: string
  barrio: string
  lat: number | null
  lon: number | null
  telefono: string
  correo: string
  web: string
  visibilidad: string
  estado: EstadoPunto
  creado: string
}

export const COOKIE_ACCESO = 'carto_acceso'
export const esPublico = () => process.env.CARTO_PUBLICO === '1'

// La tabla se crea sola la primera vez que se usa (copia del SQL en db/cartografia.sql).
let tablaLista: Promise<unknown> | null = null
export function asegurarTabla() {
  tablaLista ??= sql`
    CREATE TABLE IF NOT EXISTS carto_puntos (
      id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      nombre       TEXT NOT NULL,
      tipo         TEXT NOT NULL,
      campo        TEXT NOT NULL,
      linea        TEXT NOT NULL,
      descripcion  TEXT NOT NULL DEFAULT '',
      municipio    TEXT NOT NULL,
      barrio       TEXT NOT NULL DEFAULT '',
      lat          DOUBLE PRECISION,
      lon          DOUBLE PRECISION,
      telefono     TEXT NOT NULL DEFAULT '',
      correo       TEXT NOT NULL DEFAULT '',
      web          TEXT NOT NULL DEFAULT '',
      visibilidad  TEXT NOT NULL DEFAULT 'Solo el grupo',
      autoriza     BOOLEAN NOT NULL,
      estado       TEXT NOT NULL DEFAULT 'pendiente',
      creado       TIMESTAMPTZ NOT NULL DEFAULT now(),
      revisado     TIMESTAMPTZ
    )
  `
    // Columnas agregadas despues (saberes y formas de aportar)
    .then(() => sql`ALTER TABLE carto_puntos ADD COLUMN IF NOT EXISTS saberes TEXT NOT NULL DEFAULT ''`)
    .then(() => sql`ALTER TABLE carto_puntos ADD COLUMN IF NOT EXISTS aporta TEXT NOT NULL DEFAULT ''`)
    .catch((e) => {
    tablaLista = null
    throw e
  })
  return tablaLista
}

// ---------- Acceso del grupo (cookie firmada con la clave) ----------

function firma(clave: string) {
  return createHmac('sha256', clave).update('cartografia-zanatte-v1').digest('hex')
}

export function claveCorrecta(intento: string) {
  const clave = process.env.CARTO_CLAVE
  if (!clave) return false
  const a = Buffer.from(firma(intento.trim()))
  const b = Buffer.from(firma(clave))
  return a.length === b.length && timingSafeEqual(a, b)
}

export const tokenAcceso = () => firma(process.env.CARTO_CLAVE ?? '')

export function tieneAcceso(cookie: string | undefined) {
  if (esPublico()) return true
  if (!process.env.CARTO_CLAVE || !cookie) return false
  const a = Buffer.from(cookie)
  const b = Buffer.from(tokenAcceso())
  return a.length === b.length && timingSafeEqual(a, b)
}

// ---------- Validacion del formulario ----------

/** Quita vacios y repetidos sin importar mayusculas («Huerta» = «huerta»). */
const sinRepetir = (lista: string[]) => {
  const vistos = new Set<string>()
  return lista.filter((x) => x && !vistos.has(x.toLowerCase()) && vistos.add(x.toLowerCase()))
}
const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export function validarPunto(b: Record<string, unknown>) {
  const p = {
    nombre: texto(b.nombre, 120),
    tipo: texto(b.tipo, 20),
    campo: texto(b.campo, 20),
    linea: texto(b.linea, 120),
    // Saberes: lista limpia, sin repetidos, max 15 de 40 letras
    saberes: sinRepetir(texto(b.saberes, 600).split(/[,;\n]+/).map((x) => x.trim().replace(/\s+/g, ' ').slice(0, 40)))
      .slice(0, 15)
      .join(', '),
    aporta: (Array.isArray(b.aporta) ? b.aporta : []).filter((x): x is string => (APORTES as readonly string[]).includes(x as string)).join(' · '),
    descripcion: texto(b.descripcion, 600),
    municipio: texto(b.municipio, 80),
    barrio: texto(b.barrio, 80),
    telefono: texto(b.telefono, 30),
    correo: texto(b.correo, 100),
    web: texto(b.web, 160),
    visibilidad: texto(b.visibilidad, 20),
    lat: typeof b.lat === 'number' && Number.isFinite(b.lat) ? b.lat : null,
    lon: typeof b.lon === 'number' && Number.isFinite(b.lon) ? b.lon : null,
  }
  if (!p.nombre || !p.linea || !p.municipio) return { error: 'Faltan datos obligatorios: nombre, línea de trabajo y municipio.' }
  if (!(TIPOS as readonly string[]).includes(p.tipo)) return { error: 'Tipo no válido.' }
  if (!(CAMPOS as readonly string[]).includes(p.campo)) return { error: 'Campo no válido.' }
  if (!(VISIBILIDADES as readonly string[]).includes(p.visibilidad)) p.visibilidad = 'Solo el grupo'
  if ((p.lat === null) !== (p.lon === null)) return { error: 'La ubicación exacta está incompleta.' }
  if (p.lat !== null && p.lon !== null && (p.lat < -5 || p.lat > 14 || p.lon < -82 || p.lon > -66))
    return { error: 'Esa ubicación queda fuera de Colombia. Revisa los números.' }
  if (b.autoriza !== true) return { error: 'Para guardar, marca la autorización de uso de datos.' }
  return { punto: p }
}
