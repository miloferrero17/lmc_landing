export function About() {
  return (
    <section id="nosotros" className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Tradición, calidad y pasión por la carne
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                La Milagrosa Carnes nace del compromiso de Mariano Haedo por ofrecer productos cárnicos de la más alta
                calidad, manteniendo viva la tradición artesanal argentina.
              </p>
              <p>
                Desde La Pampa, trabajamos con productores locales que comparten nuestra visión de excelencia,
                seleccionando cuidadosamente cada pieza para garantizar frescura, sabor y terneza en cada corte.
              </p>
              <p>
                Nuestras milanesas artesanales son el resultado de años de perfeccionar la receta familiar, combinando
                técnicas tradicionales con los más altos estándares de calidad e higiene.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="font-serif text-xl mb-2">Mariano Haedo</p>
              <p className="text-sm text-muted-foreground">Fundador y Maestro Carnicero</p>
            </div>
          </div>

          <div className="relative h-[600px] lg:h-[700px]">
            <img src="/butcher-preparing-premium-meat-artisanal-craftsman.jpg" alt="Proceso artesanal" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
