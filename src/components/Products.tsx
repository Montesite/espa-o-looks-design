import productsWomen from "@/assets/products-women.jpg";
import productsMen from "@/assets/products-men.jpg";
import productsKids from "@/assets/products-kids.jpg";
import productsAccessories from "@/assets/products-accessories.jpg";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import FloatingShapes from "./FloatingShapes";

const categories = [
  {
    title: "Moda feminina",
    description: "Vestidos, blusas, saias e muito mais para todas as ocasiões.",
    image: productsWomen,
  },
  {
    title: "Moda masculina",
    description: "Camisas, calças e acessórios com estilo e elegância.",
    image: productsMen,
  },
  {
    title: "Moda infantil e brinquedos",
    description: "Roupas divertidas e brinquedos para os pequenos.",
    image: productsKids,
  },
  {
    title: "Acessórios",
    description: "Bolsas, bijuterias, óculos e muito mais para completar seu look.",
    image: productsAccessories,
  },
];

const Products = () => {
  const titleAnim = useScrollAnimation();
  const gridAnim = useScrollAnimation();

  return (
    <section id="produtos" className="relative py-20 overflow-hidden">
      <FloatingShapes count={8} color="primary" className="opacity-30" />
      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={titleAnim.ref}
          className={`text-center mb-12 transition-all duration-700 ${
            titleAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossos produtos
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Descubra nossa coleção cuidadosamente selecionada para você e toda a família
          </p>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4" />
        </div>

        <div ref={gridAnim.ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              className={`group relative rounded-lg overflow-hidden shadow-elegant hover:-translate-y-3 hover:shadow-xl transition-all duration-500 cursor-pointer ${
                gridAnim.isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"
              }`}
              style={{ transitionDelay: gridAnim.isVisible ? `${i * 120}ms` : "0ms" }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              {/* Shine effect overlay */}
              <div className="shine-effect absolute inset-0 overflow-hidden" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300 flex items-end p-6">
                <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-display text-xl font-semibold text-primary-foreground mb-1">
                    {cat.title}
                  </h3>
                  <p className="text-primary-foreground/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {cat.description}
                  </p>
                </div>
              </div>
              {/* Glow border on hover */}
              <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-primary/40 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
