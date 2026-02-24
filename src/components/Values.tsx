import { ShieldCheck, Leaf, TrendingUp, HeartHandshake } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import bgValues from "@/assets/bg-values.jpg";
import FloatingShapes from "./FloatingShapes";

const values = [
  {
    icon: ShieldCheck,
    title: "Estilo e qualidade",
    description: "Produtos que refletem as últimas tendências, feitos com materiais de alta qualidade.",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento ao cliente",
    description: "Satisfação do cliente em primeiro lugar, com atendimento personalizado e acolhedor.",
  },
  {
    icon: Leaf,
    title: "Sustentabilidade",
    description: "Compromisso com práticas sustentáveis em todos os aspectos do negócio.",
  },
  {
    icon: TrendingUp,
    title: "Inovação",
    description: "Sempre atualizados com as últimas tendências e tecnologias para experiências inovadoras.",
  },
];

const Values = () => {
  const titleAnim = useScrollAnimation();
  const cardsAnim = useScrollAnimation();

  return (
    <section id="valores" className="relative py-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgValues})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-foreground/85" />
      <FloatingShapes count={10} color="primary-foreground" className="opacity-20" />

      <div className="relative z-10 container mx-auto px-4">
        <div
          ref={titleAnim.ref}
          className={`text-center mb-12 transition-all duration-700 ${
            titleAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Nossos valores
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div ref={cardsAnim.ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div
              key={v.title}
              className={`group bg-card/10 backdrop-blur-sm border border-primary-foreground/20 rounded-lg p-6 text-center hover:bg-card/20 hover:-translate-y-3 hover:border-primary/50 transition-all duration-500 ${
                cardsAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: cardsAnim.isVisible ? `${i * 120}ms` : "0ms" }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:animate-glow-pulse transition-all duration-300">
                <v.icon className="text-primary-foreground group-hover:text-primary-foreground transition-colors duration-300" size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold text-primary-foreground mb-2">{v.title}</h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
