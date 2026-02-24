import { useState, useEffect } from "react";
import { Menu, X, Instagram } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Produtos", href: "#produtos" },
  { label: "Valores", href: "#valores" },
  { label: "Localização", href: "#localizacao" },
  { label: "Contato", href: "#contato" },
  { label: "Vitrine", href: "/vitrine" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      if (isHome) {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("/" + href);
      }
    }
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-elegant"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between h-16 md:h-20">
        <a
          href="/"
          onClick={(e) => { e.preventDefault(); navigate("/"); }}
          className="flex items-center gap-2"
        >
          <img src={logo} alt="Logo Espaço Looks" className="h-10 md:h-14 w-auto" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Menu principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href.startsWith("#") ? (isHome ? link.href : "/" + link.href) : link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="nav-link text-sm font-medium text-foreground/80 hover:text-primary transition-colors pb-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/espacolook_s?igsh=cThsYm5rd3hxa3Rm"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Espaço Looks"
            className="text-foreground/70 hover:text-primary transition-colors"
          >
            <Instagram size={20} />
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <nav className="md:hidden bg-background border-t border-border" aria-label="Menu mobile">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href.startsWith("#") ? (isHome ? link.href : "/" + link.href) : link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="text-sm font-medium text-foreground/80 hover:text-primary py-2 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://www.instagram.com/espacolook_s?igsh=cThsYm5rd3hxa3Rm"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary py-2"
            >
              <Instagram size={18} /> Instagram
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
