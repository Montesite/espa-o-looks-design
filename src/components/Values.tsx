import { ShieldCheck, Leaf, TrendingUp, HeartHandshake } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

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
    <section id="valores" className="py-20">
      <div className="container mx-auto px-4">
        <div
          ref={titleAnim.ref}
          className={`text-center mb-12 transition-all duration-700 ${
            titleAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossos valores
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div ref={cardsAnim.ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div
              key={v.title}
              className={`bg-card border border-border rounded-lg p-6 text-center hover:shadow-elegant hover:-translate-y-2 group transition-all duration-500 ${
                cardsAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: cardsAnim.isVisible ? `${i * 120}ms` : "0ms" }}
            >
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                <v.icon className="text-primary group-hover:text-primary-foreground transition-colors duration-300" size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
