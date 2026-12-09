import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sala Virtual · Meditación en línea | Zanatte',
  description:
    'Entra desde la web a las meditaciones en línea de Zanatte. Un espacio abierto, sin dogmas, para respirar y meditar en comunidad estés donde estés.',
  openGraph: {
    title: 'Sala Virtual · Meditación en línea | Zanatte',
    description: 'Meditación nocturna en comunidad, lunes a viernes. Entra desde tu celular o computador.',
    url: 'https://zanatte.com.co/sala-virtual',
    siteName: 'Zanatte',
    locale: 'es_CO',
    type: 'website',
    images: [{ url: '/images/og-zanatte.jpg', width: 1200, height: 630 }],
  },
}

export default function SalaVirtualLayout({ children }: { children: React.ReactNode }) {
  return children
}
