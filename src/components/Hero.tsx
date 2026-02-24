import { ChevronDown, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import FloatingShapes from "./FloatingShapes";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      <img
        src={heroBg}
        alt="Interior elegante da loja Espaço Looks"
        className="absolute inset-0 w-full h-full object-cover scale-105 animate-[scale-in_1.5s_ease-out_forwards]"
        loading="eager"
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <FloatingShapes count={18} color="primary-foreground" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="inline-block mb-6 opacity-0 animate-fade-in-up">
          <span className="px-4 py-1.5 rounded-full border border-primary-foreground/30 text-primary-foreground/70 text-xs font-medium tracking-widest uppercase">
            Moda &amp; Estilo em Blumenau
          </span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-4 opacity-0 animate-fade-in-up [animation-delay:200ms]">
          Espaço Looks
        </h1>
        <p className="font-display text-xl md:text-2xl italic text-primary-foreground/80 mb-6 opacity-0 animate-fade-in-up [animation-delay:400ms]">
          A moda que te define
        </p>
        <h2 className="text-base md:text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-8 font-body opacity-0 animate-fade-in-up [animation-delay:600ms]">
          Moda feminina, masculina e infantil com atendimento personalizado e produtos de alta qualidade em Blumenau, SC
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up [animation-delay:800ms]">
          <a
            href="https://wa.me/5547999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 rounded-md bg-accent text-accent-foreground font-medium hover:bg-accent/90 hover:scale-105 hover:shadow-lg hover:shadow-accent/30 transition-all duration-300"
          >
            Fale conosco
          </a>
          <a
            href="#produtos"
            className="inline-flex items-center justify-center px-8 py-3 rounded-md bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/30 font-medium hover:bg-primary-foreground/20 hover:scale-105 hover:border-primary-foreground/50 transition-all duration-300"
          >
            Nossos produtos
          </a>
          <Link
            to="/vitrine"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-md bg-gold text-gold-foreground font-medium hover:bg-gold/90 hover:scale-105 hover:shadow-lg hover:shadow-gold/30 transition-all duration-300"
          >
            <ShoppingBag size={18} />
            Ver vitrine
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#sobre"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-primary-foreground/60 hover:text-primary-foreground transition-colors"
        aria-label="Rolar para baixo"
      >
        <ChevronDown size={28} style={{ animation: "scroll-bounce 2s ease-in-out infinite" }} />
      </a>
    </section>
  );
};

export default Hero;
