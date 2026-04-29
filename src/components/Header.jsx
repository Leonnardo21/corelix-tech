import { useState } from "react";
import { Menu, X } from "lucide-react";
import { handleSmoothScroll } from "../utils/scrollUtils";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScroll = (e, targetId) => {
    handleSmoothScroll(e, targetId);
    // Fecha o menu mobile ao clicar em um link
    setIsMenuOpen(false);
  };

  // Ajustado: text-brand-white, tamanho aumentado para text-base (16px) ou text-lg (18px)
  const navLinkClass =
    "relative text-brand-white text-base lg:text-lg hover:text-brand-blue transition-colors duration-300 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-brand-blue after:transition-all after:duration-300 hover:after:w-full cursor-pointer";

  return (
    <header className="fixed w-full z-50 bg-brand-dark/80 md:bg-brand-dark/60 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl md:text-2xl font-bold text-brand-white tracking-tight">
          Corelix Tech<span className="text-brand-blue">.</span>
        </div>

        {/* Menu Desktop - Corrigido 'hidden' e aumentado o espaçamento entre links */}
        <nav className="hidden md:flex space-x-10 font-medium">
          <a
            href="#sobre"
            onClick={(e) => handleScroll(e, "#sobre")}
            className={navLinkClass}
          >
            Sobre
          </a>
          <a
            href="#servicos"
            onClick={(e) => handleScroll(e, "#servicos")}
            className={navLinkClass}
          >
            Serviços
          </a>
          <a
            href="#projetos"
            onClick={(e) => handleScroll(e, "#projetos")}
            className={navLinkClass}
          >
            Projetos
          </a>
          <a
            href="#contato"
            onClick={(e) => handleScroll(e, "#contato")}
            className={navLinkClass}
          >
            Contato
          </a>
        </nav>

        {/* Mobile Menu Icon - Corrigido para branco para aparecer no fundo escuro */}
        <div
          className="md:hidden text-brand-white cursor-pointer p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </div>
      </div>

      {/* Menu Mobile Dropdown */}
      {isMenuOpen && (
        <nav className="md:hidden absolute top-20 left-0 w-full bg-brand-dark/95 backdrop-blur-lg border-b border-white/10 flex flex-col p-6 space-y-6 shadow-xl">
          <a
            href="#sobre"
            onClick={(e) => handleScroll(e, "#sobre")}
            className="text-brand-white hover:text-brand-blue text-lg font-medium transition-colors"
          >
            Sobre
          </a>
          <a
            href="#servicos"
            onClick={(e) => handleScroll(e, "#servicos")}
            className="text-brand-white hover:text-brand-blue text-lg font-medium transition-colors"
          >
            Serviços
          </a>
          <a
            href="#projetos"
            onClick={(e) => handleScroll(e, "#projetos")}
            className="text-brand-white hover:text-brand-blue text-lg font-medium transition-colors"
          >
            Projetos
          </a>
          <a
            href="#contato"
            onClick={(e) => handleScroll(e, "#contato")}
            className="text-brand-white hover:text-brand-blue text-lg font-medium transition-colors"
          >
            Contato
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
