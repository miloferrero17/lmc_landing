import { MapPin, Phone, Mail } from "lucide-react"

export function Contact() {
  return (
    <section id="contacto" className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Hablemos de tu pedido</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Estamos listos para atenderte y preparar tu pedido con la calidad que nos caracteriza. Contactanos por
              cualquiera de nuestros canales.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Ubicación</h3>
                  <p className="text-muted-foreground">La Pampa, Argentina</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Teléfono</h3>
                  <p className="text-muted-foreground">+54 9 2954 847336</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Email</h3>
                  <p className="text-muted-foreground">info@lamilagrosacarnes.com.ar</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-[500px] lg:h-full min-h-[400px]">
            <img
              src="/butcher-shop-storefront-argentina-traditional.jpg"
              alt="Contacto"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
