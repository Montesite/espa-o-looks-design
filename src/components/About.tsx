import { Heart, Users, Sparkles } from "lucide-react";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-section-alt">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossa história
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-muted-foreground leading-relaxed text-lg">
            Espaço Looks foi fundada em 2026 por Paulo e seus filhos, Andressa e Débora, com o objetivo de criar um espaço único e acolhedor para os amantes de moda e estilo. A ideia surgiu da paixão compartilhada pela família em oferecer produtos de alta qualidade e um atendimento personalizado, tornando a experiência de compra inesquecível.
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg mt-4">
            Com uma equipe dedicada e apaixonada, Espaço Looks se compromete a ser mais do que apenas uma loja, mas um ponto de encontro para aqueles que buscam expressar seu estilo e personalidade através da moda.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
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
          ].map((item) => (
            <div
              key={item.title}
              className="bg-card rounded-lg p-8 text-center shadow-elegant hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <item.icon className="text-primary" size={24} />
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
