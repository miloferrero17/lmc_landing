import { Button } from "@/components/ui/button"

export function Products() {
  const products = [
    {
      title: "Bondiola Cocida",
      description: "Bondiola de cerdo cocida lentamente, jugosa y tierna. Perfecta para sándwiches y picadas.",
      image: "/grilled-pork-shoulder-bondiola-on-barbecue-grill-a.jpg",
    },
    {
      title: "Jamón Cocido Artesanal",
      description: "Jamón de cerdo cocido de forma artesanal, sin aditivos. Sabor auténtico y natural.",
      image: "/cooked-ham-on-barbecue-grill-argentinian-asado-sty.jpg",
    },
    {
      title: "Matambre Arrollado",
      description: "Matambre de cerdo relleno y cocido, ideal para ocasiones especiales y reuniones.",
      image: "/rolled-matambre-pork-on-grill-argentinian-barbecue.jpg",
    },
  ]

  return (
    <section id="productos" className="py-24 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Nuestros productos</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Cada producto es el resultado de nuestra dedicación a la cocción artesanal y el respeto por la tradición
            carnicera argentina
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <div key={index} className="bg-card overflow-hidden group cursor-pointer">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl font-bold mb-3">{product.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Ver Catálogo Completo
          </Button>
        </div>
      </div>
    </section>
  )
}
