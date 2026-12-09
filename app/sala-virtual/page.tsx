'use client'
import { useEffect } from 'react'
import { SV_CSS, SV_BODY, HORARIO } from './sala-content'

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

const aMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
const ampm = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`
}

/** Calcula si hay una meditacion en curso o cual es la proxima (hora de Colombia, UTC-5). */
function estadoSala(): { enCurso: boolean; texto: string } {
  const col = new Date(Date.now() - 5 * 3600 * 1000) // Colombia no tiene horario de verano
  const dia = col.getUTCDay()
  const ahora = col.getUTCHours() * 60 + col.getUTCMinutes()

  for (const s of HORARIO) {
    if (s.dias.includes(dia) && ahora >= aMin(s.inicio) - 10 && ahora < aMin(s.fin)) {
      return {
        enCurso: true,
        texto: ahora < aMin(s.inicio) ? `${s.nombre} · empieza a las ${ampm(s.inicio)}` : `${s.nombre} · en curso ahora`,
      }
    }
  }
  for (let d = 0; d < 8; d++) {
    const diaB = (dia + d) % 7
    const proximas = HORARIO.filter((s) => s.dias.includes(diaB) && (d > 0 || aMin(s.inicio) > ahora)).sort(
      (a, b) => aMin(a.inicio) - aMin(b.inicio)
    )
    if (proximas.length) {
      const s = proximas[0]
      const cuando = d === 0 ? 'hoy' : d === 1 ? 'mañana' : `el ${DIAS[diaB]}`
      return { enCurso: false, texto: `Próxima: ${cuando} · ${ampm(s.inicio)}` }
    }
  }
  return { enCurso: false, texto: 'Meditación en línea' }
}

export default function SalaVirtualPage() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.fade-in').forEach((el) => obs.observe(el))

    const pintar = () => {
      const { enCurso, texto } = estadoSala()
      document.getElementById('sv-estado')?.classList.toggle('en-curso', enCurso)
      const t = document.getElementById('sv-estado-txt')
      if (t) t.textContent = texto
    }
    pintar()
    const reloj = setInterval(pintar, 30_000)

    return () => {
      obs.disconnect()
      clearInterval(reloj)
    }
  }, [])

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SV_CSS }} />
      <div dangerouslySetInnerHTML={{ __html: SV_BODY }} />
    </>
  )
}
