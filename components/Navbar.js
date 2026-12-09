'use client'

import Link from 'next/link'
import { useState } from 'react'
import Logo from '@/components/Logo'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="site-nav glass" aria-label="Navegación principal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nav-row flex items-center justify-between">
          <Logo />

          <div className="nav-links hidden md:flex items-center">
            <Link href="#servicios" className="font-medium transition-colors">
              Servicios
            </Link>
            <Link href="#nosotros" className="font-medium transition-colors">
              Nosotros
            </Link>
            <a href="#contacto" className="btn-primary">
              Contáctanos
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="menu-toggle"
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4 px-4">
              <Link href="#servicios" className="font-medium" onClick={() => setIsOpen(false)}>
                Servicios
              </Link>
              <Link href="#nosotros" className="font-medium" onClick={() => setIsOpen(false)}>
                Nosotros
              </Link>
              <a href="#contacto" className="btn-primary w-fit" onClick={() => setIsOpen(false)}>
                Contáctanos
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
