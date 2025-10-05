export function Values() {
  const values = [
    {
      number: "1",
      title: "Calidad Premium",
      description:
        "Seleccionamos las mejores carnes de cerdo, garantizando frescura y sabor excepcional en cada producto cocido.",
    },
    {
      number: "2",
      title: "Cocción Artesanal",
      description:
        "Cocinamos nuestros productos con técnicas tradicionales, respetando los tiempos y métodos de siempre para lograr la textura perfecta.",
    },
    {
      number: "3",
      title: "Origen Pampeano",
      description:
        "Orgullosamente argentinos, traemos lo mejor de La Pampa directamente a tu mesa con trazabilidad completa.",
    },
  ]

  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-center">Nuestros pilares fundamentales</h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          Tres valores que definen nuestra identidad y compromiso con la excelencia
        </p>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {values.map((value) => (
            <div key={value.number} className="text-center md:text-left">
              <div className="font-serif text-7xl md:text-8xl font-bold mb-6 text-primary/20">{value.number}</div>
              <h3 className="font-serif text-2xl font-bold mb-4">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
