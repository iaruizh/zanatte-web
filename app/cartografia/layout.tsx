import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cartografía Ambiental y Artística | Zanatte',
  description:
    'Mapa colaborativo de personas, colectivos y lugares que trabajan en temas ambientales y artísticos en Colombia.',
  // Mientras el mapa sea solo del grupo, que no aparezca en buscadores.
  robots: { index: false, follow: false },
}

export default function CartografiaLayout({ children }: { children: React.ReactNode }) {
  return children
}
