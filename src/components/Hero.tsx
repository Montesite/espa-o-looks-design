import heroBg from "@/assets/hero-bg.jpg";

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
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-4 opacity-0 animate-fade-in-up">
          Espaço Looks
        </h1>
        <p className="font-display text-xl md:text-2xl italic text-primary-foreground/80 mb-6 opacity-0 animate-fade-in-up [animation-delay:200ms]">
          A moda que te define
        </p>
        <h2 className="text-base md:text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-8 font-body opacity-0 animate-fade-in-up [animation-delay:400ms]">
          Moda feminina, masculina e infantil com atendimento personalizado e produtos de alta qualidade em Blumenau, SC
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up [animation-delay:600ms]">
          <a
            href="https://wa.me/5547999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 rounded-md bg-accent text-accent-foreground font-medium hover:bg-accent/90 hover:scale-105 transition-all duration-300"
          >
            Fale conosco
          </a>
          <a
            href="#produtos"
            className="inline-flex items-center justify-center px-8 py-3 rounded-md bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/30 font-medium hover:bg-primary-foreground/20 hover:scale-105 transition-all duration-300"
          >
            Nossos produtos
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
