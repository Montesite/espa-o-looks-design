import { MapPin, Clock, Phone, Mail } from "lucide-react";

const Location = () => {
  return (
    <section id="localizacao" className="py-20 bg-section-alt">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Localização e contato
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Info */}
          <div id="contato" className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <MapPin className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Endereço</h3>
                <p className="text-muted-foreground">Rua Bruno Morell, 75, Testo Salto, Blumenau - SC, 89074-580</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <Clock className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Horário de funcionamento</h3>
                <p className="text-muted-foreground">Segunda a sexta: 13:00 às 17:30</p>
                <p className="text-muted-foreground">Sábado: 09:00 às 13:00</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <Mail className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">E-mail</h3>
                <a href="mailto:espacolook.s26@gmail.com" className="text-primary hover:underline">
                  espacolook.s26@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <Phone className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">WhatsApp</h3>
                <a
                  href="https://wa.me/5547999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Fale conosco pelo WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-lg overflow-hidden shadow-elegant h-80 lg:h-auto">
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
