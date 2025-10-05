import { Instagram, Facebook, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-xl">M</span>
              </div>
              <span className="font-serif text-xl font-bold">La Milagrosa</span>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Tradición artesanal argentina en cada corte desde La Pampa.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Navegación</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#inicio" className="opacity-80 hover:opacity-100 transition-opacity">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#nosotros" className="opacity-80 hover:opacity-100 transition-opacity">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#productos" className="opacity-80 hover:opacity-100 transition-opacity">
                  Productos
                </a>
              </li>
              <li>
                <a href="#contacto" className="opacity-80 hover:opacity-100 transition-opacity">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Productos</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Bondiola Cocida</li>
              <li>Jamón Cocido Artesanal</li>
              <li>Matambre Arrollado</li>
              <li>Productos Especiales</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Seguinos</h3>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/la.milagrosa.carnes/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/20 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary/20 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="mailto:info@lamilagrosacarnes.com.ar"
                className="w-10 h-10 bg-primary/20 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/20 text-center text-sm opacity-80">
          <p>© {new Date().getFullYear()} La Milagrosa Carnes. Todos los derechos reservados.</p>
          <p className="mt-2">Fundado por Mariano Haedo - La Pampa, Argentina</p>
        </div>
      </div>
    </footer>
  )
}
