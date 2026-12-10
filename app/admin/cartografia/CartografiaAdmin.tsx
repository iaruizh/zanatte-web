'use client'
import { useState } from 'react'
import type { EstadoPunto, Punto } from '@/lib/cartografia'

const COLOR_CAMPO: Record<string, string> = { Ambiental: '#2E7D32', Artístico: '#9C3D5A', Ambos: '#C8A030' }
const ESTADOS: { id: EstadoPunto | 'todos'; nombre: string }[] = [
  { id: 'pendiente', nombre: 'Por revisar' },
  { id: 'aprobado', nombre: 'En el mapa' },
  { id: 'oculto', nombre: 'Ocultos' },
  { id: 'todos', nombre: 'Todos' },
]

export default function CartografiaAdmin({ puntos: inicial }: { puntos: Punto[] }) {
  const [puntos, setPuntos] = useState(inicial)
  const [filtro, setFiltro] = useState<EstadoPunto | 'todos'>('pendiente')
  const [ocupado, setOcupado] = useState<string | null>(null)
  const [error, setError] = useState('')

  async function llamar(metodo: 'PATCH' | 'DELETE', body: object, id: string) {
    setOcupado(id)
    setError('')
    try {
      const r = await fetch('/api/admin/cartografia', {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!r.ok) throw new Error()
      return true
    } catch {
      setError('No se pudo guardar el cambio. Intenta de nuevo.')
      return false
    } finally {
      setOcupado(null)
    }
  }
  async function cambiar(id: string, estado: EstadoPunto) {
    if (await llamar('PATCH', { id, estado }, id)) setPuntos((ps) => ps.map((p) => (p.id === id ? { ...p, estado } : p)))
  }
  async function borrar(p: Punto) {
    if (!confirm(`¿Borrar definitivamente "${p.nombre}"? Esto no se puede deshacer.`)) return
    if (await llamar('DELETE', { id: p.id }, p.id)) setPuntos((ps) => ps.filter((x) => x.id !== p.id))
  }

  const cuenta = (e: EstadoPunto) => puntos.filter((p) => p.estado === e).length
  const visibles = filtro === 'todos' ? puntos : puntos.filter((p) => p.estado === filtro)
  const boton = (fondo: string, color = '#fff') => ({
    padding: '7px 14px', borderRadius: 4, border: fondo === '#fff' ? '1px solid #ccc' : 'none',
    background: fondo, color, cursor: 'pointer', fontSize: 13,
  })

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '32px 24px', maxWidth: 1100, margin: '0 auto', color: '#222' }}>
      <p style={{ fontSize: 13, marginBottom: 10 }}>
        <a href="/admin" style={{ color: '#7A6A52' }}>← Reservas</a>
      </p>
      <h1 style={{ fontSize: 24, marginBottom: 4 }}>Cartografía Ambiental y Artística — Puntos</h1>
      <p style={{ color: '#666', marginBottom: 22, fontSize: 14, lineHeight: 1.6 }}>
        Los puntos nuevos llegan como «Por revisar». Al aprobarlos aparecen en{' '}
        <a href="/cartografia" target="_blank" style={{ color: '#2E7D32' }}>zanatte.com.co/cartografia</a>. ·{' '}
        <a href="/api/admin/cartografia?formato=csv" style={{ color: '#2E7D32' }}>Descargar todo en CSV</a>
      </p>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
        {ESTADOS.map((e) => (
          <button
            key={e.id}
            onClick={() => setFiltro(e.id)}
            style={{
              padding: '7px 15px', borderRadius: 16, border: '1px solid #ddd', cursor: 'pointer', fontSize: 13,
              background: filtro === e.id ? '#3D2E20' : '#fff', color: filtro === e.id ? '#fff' : '#333',
            }}
          >
            {e.nombre} ({e.id === 'todos' ? puntos.length : cuenta(e.id)})
          </button>
        ))}
      </div>
      {error && <p style={{ color: '#B23A3A', marginBottom: 12 }}>{error}</p>}

      {visibles.length === 0 && <p style={{ color: '#888', padding: '20px 0' }}>No hay puntos en esta lista.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {visibles.map((p) => (
          <div key={p.id} style={{ background: '#F7F3EE', borderRadius: 6, padding: 18, opacity: ocupado === p.id ? 0.6 : 1 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 6 }}>
              <span style={{ background: COLOR_CAMPO[p.campo], color: '#fff', borderRadius: 12, padding: '2px 10px', fontSize: 12 }}>{p.campo}</span>
              <strong style={{ fontSize: 17 }}>{p.nombre}</strong>
              <span style={{ color: '#7A6A52', fontSize: 13 }}>{p.tipo} · {p.visibilidad}</span>
              <span style={{ marginLeft: 'auto', color: '#999', fontSize: 12 }}>
                {new Date(p.creado).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' })}
              </span>
            </div>
            <div style={{ fontSize: 14, color: '#3D2E20', lineHeight: 1.6 }}>
              <div><b>Línea:</b> {p.linea}</div>
              {p.saberes && <div><b>Saberes:</b> {p.saberes}</div>}
              {p.aporta && <div><b>Puede aportar:</b> {p.aporta}</div>}
              {p.descripcion && <div>{p.descripcion}</div>}
              <div><b>Lugar:</b> {[p.barrio, p.municipio].filter(Boolean).join(', ')}{p.lat !== null && ` (${p.lat}, ${p.lon})`}</div>
              {(p.telefono || p.correo || p.web) && (
                <div style={{ color: '#555' }}>{[p.telefono, p.correo, p.web].filter(Boolean).join(' · ')}</div>
              )}
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
              {p.estado !== 'aprobado' && (
                <button disabled={!!ocupado} onClick={() => cambiar(p.id, 'aprobado')} style={boton('#2E7D32')}>Aprobar y mostrar</button>
              )}
              {p.estado !== 'oculto' && (
                <button disabled={!!ocupado} onClick={() => cambiar(p.id, 'oculto')} style={boton('#fff', '#333')}>Ocultar</button>
              )}
              <button disabled={!!ocupado} onClick={() => borrar(p)} style={{ ...boton('#fff', '#B23A3A'), marginLeft: 'auto' }}>Borrar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
