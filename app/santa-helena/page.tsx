'use client'
import { useEffect } from 'react'
import { SH_CSS, SH_BODY } from './santa-helena-content'

export default function SantaHelenaPage() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.fade-in').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SH_CSS }} />
      <div dangerouslySetInnerHTML={{ __html: SH_BODY }} />
    </>
  )
}
