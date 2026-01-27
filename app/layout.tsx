import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MG Consultas - Capacitación Contable y Fiscal en México',
  description: 'Cursos y asesorías contables y fiscales impartidas por contadores preparados. Capacitación clara, práctica y profesional.',
  keywords: 'contabilidad, cursos contables, asesoría fiscal, SAT, capacitación contable, México',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}





