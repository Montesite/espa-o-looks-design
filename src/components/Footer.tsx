import { Instagram, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <img src={logo} alt="Logo Espaço Looks" className="h-12 w-auto mb-4 brightness-0 invert" />
            <p className="text-primary-foreground/70 text-sm italic font-display">A moda que te define</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-lg font-semibold mb-3">Contato</h3>
            <div className="flex items-center gap-2 text-primary-foreground/70 text-sm">
              <MapPin size={16} />
              <span>Rua Bruno Morell, 75, Testo Salto, Blumenau - SC</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/70 text-sm">
              <Mail size={16} />
              <a href="mailto:espacolook.s26@gmail.com" className="hover:text-primary-foreground transition-colors">
                espacolook.s26@gmail.com
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-lg font-semibold mb-3">Redes sociais</h3>
            <a
              href="https://www.instagram.com/espacolook_s?igsh=cThsYm5rd3hxa3Rm"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-foreground/70 text-sm hover:text-primary-foreground transition-colors"
            >
              <Instagram size={16} />
              @espacolook_s
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center">
          <p className="text-primary-foreground/50 text-xs">
            &copy; {new Date().getFullYear()} Espaço Looks. CNPJ: 64.725.842/0001-93. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
