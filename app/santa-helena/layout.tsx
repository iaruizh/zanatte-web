import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Encuentro Semanal de Salud, Naturaleza y Comunidad · Parque Santa Helena | Zanatte',
  description:
    'Todos los miércoles de 6:00 a 8:30 a. m. en el Parque Santa Helena (Calle 147 con Cra 50, Bogotá): Tai Chi y Kung Fu, círculo de palabra, charlas y minga por el jardín polinizador. Entrada libre, sin costo.',
  openGraph: {
    title: 'Encuentro Semanal de Salud, Naturaleza y Comunidad',
    description: 'Todos los miércoles · 6:00 a 8:30 a. m. · Parque Santa Helena, Bogotá · Entrada libre.',
    url: 'https://zanatte.com.co/santa-helena',
    siteName: 'Zanatte',
    locale: 'es_CO',
    type: 'website',
    images: [{ url: '/images/santa-helena-flyer.jpg', width: 1080, height: 1620 }],
  },
}

export default function SantaHelenaLayout({ children }: { children: React.ReactNode }) {
  return children
}
