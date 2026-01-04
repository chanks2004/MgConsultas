'use client'

import Link from 'next/link'
import { useState } from 'react'
import Logo from './Logo'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Logo variant="default" size="sm" showTagline={false} href="/" />
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-600 transition-colors">
              Inicio
            </Link>
            <Link href="/nosotros" className="text-gray-700 hover:text-primary-600 transition-colors">
              Nosotros
            </Link>
            <Link href="/servicios" className="text-gray-700 hover:text-primary-600 transition-colors">
              Servicios
            </Link>
            <Link href="/cursos" className="text-gray-700 hover:text-primary-600 transition-colors">
              Cursos
            </Link>
            <Link href="/certificados" className="text-gray-700 hover:text-primary-600 transition-colors">
              Certificados
            </Link>
            <Link href="/contacto" className="text-gray-700 hover:text-primary-600 transition-colors">
              Contacto
            </Link>
            <Link href="/agendar-asesoria" className="btn-primary text-sm">
              Agendar Asesoría
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block py-2 text-gray-700 hover:text-primary-600">
              Inicio
            </Link>
            <Link href="/nosotros" className="block py-2 text-gray-700 hover:text-primary-600">
              Nosotros
            </Link>
            <Link href="/servicios" className="block py-2 text-gray-700 hover:text-primary-600">
              Servicios
            </Link>
            <Link href="/cursos" className="block py-2 text-gray-700 hover:text-primary-600">
              Cursos
            </Link>
            <Link href="/certificados" className="block py-2 text-gray-700 hover:text-primary-600">
              Certificados
            </Link>
            <Link href="/contacto" className="block py-2 text-gray-700 hover:text-primary-600">
              Contacto
            </Link>
            <Link href="/agendar-asesoria" className="block btn-primary text-center">
              Agendar Asesoría
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}

