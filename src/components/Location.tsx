import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import bgLocation from "@/assets/bg-location.jpg";
import FloatingShapes from "./FloatingShapes";

const Location = () => {
  const titleAnim = useScrollAnimation();
  const contentAnim = useScrollAnimation();

  return (
    <section id="localizacao" className="relative py-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgLocation})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-background/92" />
      <FloatingShapes count={6} color="primary" className="opacity-15" />

      <div className="relative z-10 container mx-auto px-4">
        <div
          ref={titleAnim.ref}
          className={`text-center mb-12 transition-all duration-700 ${
            titleAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
            Localização e contato
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div ref={contentAnim.ref} className="grid lg:grid-cols-2 gap-8">
          <div
            id="contato"
            className={`space-y-6 transition-all duration-700 ${
              contentAnim.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            {[
              {
                icon: MapPin,
                title: "Endereço",
                content: <p className="text-foreground">Rua Bruno Morell, 75, Testo Salto, Blumenau - SC, 89074-580</p>,
              },
              {
                icon: Clock,
                title: "Horário de funcionamento",
                content: (
                  <div className="space-y-1 text-foreground text-sm">
                    <p><span className="font-medium">Domingo:</span> Fechada</p>
                    <p><span className="font-medium">Segunda a Quinta:</span> 08:30–12:00 / 13:00–17:00</p>
                    <p><span className="font-medium">Sexta:</span> 08:00–12:00 / 13:00–17:30</p>
                    <p><span className="font-medium">Sábado:</span> 09:00–13:00</p>
                  </div>
                ),
              },
              {
                icon: Mail,
                title: "E-mail",
                content: (
                  <a href="mailto:espacolook.s26@gmail.com" className="text-primary hover:underline">
                    espacolook.s26@gmail.com
                  </a>
                ),
              },
              {
                icon: Phone,
                title: "WhatsApp",
                content: (
                  <a href="https://wa.me/5547999999999" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Fale conosco pelo WhatsApp
                  </a>
                ),
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className={`group flex items-start gap-4 bg-card/60 backdrop-blur-sm rounded-lg p-4 hover:bg-card/80 hover:shadow-elegant transition-all duration-500 ${
                  contentAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: contentAnim.isVisible ? `${i * 100 + 200}ms` : "0ms" }}
              >
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:scale-110 group-hover:animate-glow-pulse transition-all duration-300">
                  <item.icon className="text-primary group-hover:text-primary-foreground transition-colors" size={20} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
                  {item.content}
                </div>
              </div>
            ))}
          </div>

          <div
            className={`rounded-lg overflow-hidden shadow-elegant h-80 lg:h-auto transition-all duration-700 delay-300 hover:shadow-xl ${
              contentAnim.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3564.123!2d-49.0658!3d-26.8769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zRXNwYcOnbyBMb29rcw!5e0!3m2!1spt-BR!2sbr!4v1600000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Espaço Looks no mapa"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
