import { Anton, Cormorant_Garamond, Space_Grotesk } from 'next/font/google'
import './globals.css'

const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], style: ['italic'], variable: '--font-cormorant' })
const grotesk = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-grotesk' })

export const metadata = { title: 'Lune de miel — Dubaï · Offre privée' }
export const viewport = { width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${anton.variable} ${cormorant.variable} ${grotesk.variable}`}>
      <body>{children}</body>
    </html>
  )
}
