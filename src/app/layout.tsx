import type { Metadata } from 'next'
import { DM_Sans, DM_Mono } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-dm-mono' })

export const metadata: Metadata = {
  title: 'IRONFORM — Ropa & Accesorios Gym',
  description: 'Ropa técnica y accesorios para el atleta moderno.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${dmSans.variable} ${dmMono.variable}`}>
        <Nav />
        <CartDrawer open={false} onClose={function (): void {
          throw new Error('Function not implemented.')
        } } />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}