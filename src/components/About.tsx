import { Heart, Users, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import bgAbout from "@/assets/bg-about.jpg";
import FloatingShapes from "./FloatingShapes";

const cards = [
  {
    icon: Heart,
    title: "Missão",
    text: "Proporcionar experiências de moda únicas e personalizadas, oferecendo roupas e acessórios de alta qualidade que inspiram confiança e estilo aos nossos clientes.",
  },
  {
    icon: Sparkles,
    title: "Visão",
    text: "Ser a referência em moda na cidade, reconhecida pela excelência no atendimento, inovação e compromisso com a sustentabilidade.",
  },
  {
    icon: Users,
    title: "Valores",
    text: "Estilo e qualidade, atendimento ao cliente, sustentabilidade e inovação em todos os aspectos do nosso negócio.",
  },
];

const About = () => {
  const titleAnim = useScrollAnimation();
  const textAnim = useScrollAnimation();
  const cardsAnim = useScrollAnimation();

  return (
    <section id="sobre" className="relative py-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgAbout})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-background/90" />
      <FloatingShapes count={10} color="primary" className="opacity-20" />

      <div className="relative z-10 container mx-auto px-4">
        <div
          ref={titleAnim.ref}
          className={`text-center mb-12 transition-all duration-700 ${
            titleAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossa história
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div
          ref={textAnim.ref}
          className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 delay-200 ${
            textAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="leading-relaxed text-lg text-foreground">
            Espaço Looks foi fundada em 2026 por Paulo e seus filhos, Andressa e Débora, com o objetivo de criar um espaço único e acolhedor para os amantes de moda e estilo. A ideia surgiu da paixão compartilhada pela família em oferecer produtos de alta qualidade e um atendimento personalizado, tornando a experiência de compra inesquecível.
          </p>
          <p className="leading-relaxed text-lg mt-4 text-foreground">
            Com uma equipe dedicada e apaixonada, Espaço Looks se compromete a ser mais do que apenas uma loja, mas um ponto de encontro para aqueles que buscam expressar seu estilo e personalidade através da moda.
          </p>
        </div>

        <div ref={cardsAnim.ref} className="grid md:grid-cols-3 gap-8">
          {cards.map((item, i) => (
            <div
              key={item.title}
              className={`group bg-card/80 backdrop-blur-sm rounded-lg p-8 text-center shadow-elegant hover:-translate-y-3 hover:shadow-xl transition-all duration-500 ${
                cardsAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: cardsAnim.isVisible ? `${i * 150}ms` : "0ms" }}
            >
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:animate-glow-pulse transition-all duration-300">
                <item.icon className="text-primary group-hover:text-primary-foreground transition-colors duration-300" size={24} />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
