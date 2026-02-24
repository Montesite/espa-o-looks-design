import { ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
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
  const vitrineAnim = useScrollAnimation();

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

        {/* Vitrine CTA */}
        <div
          ref={vitrineAnim.ref}
          className={`mt-16 transition-all duration-700 ${
            vitrineAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-gradient-shift p-[2px]">
            <div className="bg-background rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start mb-3">
                  <Sparkles className="text-gold" size={20} />
                  <span className="text-gold font-medium text-sm tracking-widest uppercase">Vitrine Online</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
                  Explore toda a nossa coleção
                </h3>
                <p className="text-muted-foreground max-w-lg">
                  Navegue pela nossa vitrine completa com todos os produtos disponíveis. Veja preços, tamanhos e novidades em primeira mão — tudo atualizado em tempo real.
                </p>
              </div>
              <Link
                to="/vitrine"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gold text-gold-foreground font-semibold text-lg hover:scale-105 hover:shadow-lg hover:shadow-gold/30 transition-all duration-300 shrink-0"
              >
                <ShoppingBag size={22} />
                Acessar vitrine
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
