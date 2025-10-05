"use client"

import { useState } from "react"
import { Menu, X, Instagram } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-xl">M</span>
            </div>
            <span className="font-serif text-xl font-bold">La Milagrosa</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-sm hover:text-primary transition-colors">
              Inicio
            </a>
            <a href="#nosotros" className="text-sm hover:text-primary transition-colors">
              Nosotros
            </a>
            <a href="#productos" className="text-sm hover:text-primary transition-colors">
              Productos
            </a>
            <a href="#contacto" className="text-sm hover:text-primary transition-colors">
              Contacto
            </a>
          </nav>

          <a
            href="https://www.instagram.com/la.milagrosa.carnes/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 transition-colors"
            aria-label="Seguinos en Instagram"
          >
            <Instagram size={18} />
            <span className="text-sm font-medium">Seguinos</span>
          </a>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a href="#inicio" className="text-sm hover:text-primary transition-colors">
                Inicio
              </a>
              <a href="#nosotros" className="text-sm hover:text-primary transition-colors">
                Nosotros
              </a>
              <a href="#productos" className="text-sm hover:text-primary transition-colors">
                Productos
              </a>
              <a href="#contacto" className="text-sm hover:text-primary transition-colors">
                Contacto
              </a>
              <a
                href="https://www.instagram.com/la.milagrosa.carnes/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 transition-colors w-full"
                aria-label="Seguinos en Instagram"
              >
                <Instagram size={18} />
                <span className="text-sm font-medium">Seguinos en Instagram</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
