import { useState, useEffect } from "react";
import { Menu, X, Activity } from "lucide-react";
import siteData from "@/data/siteData.json";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed left-0 top-0 z-50 w-full transition-all duration-300 ease-in-out",
        isScrolled
          ? "bg-white/90 shadow-md backdrop-blur-md py-3"
          : "bg-transparent py-5"
      )}
      role="banner"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2 text-2xl font-bold tracking-tight text-primary transition-transform hover:scale-105"
          onClick={closeMenu}
          aria-label="KliniK - Voltar para o início"
        >
          <Activity className="h-8 w-8 text-secondary" aria-hidden="true" />
          <span>KliniK</span>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-8"
          role="navigation"
          aria-label="Navegação principal"
        >
          {siteData.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-black hover:text-primary transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-primary"
            aria-label="Agendar consulta"
          >
            Agendar Consulta
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center justify-center rounded-md p-2 text-black hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Abrir menu de navegação"
        >
          <span className="sr-only">Abrir menu principal</span>
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        className={cn(
          "md:hidden absolute left-0 top-full w-full origin-top bg-white shadow-xl transition-all duration-300 ease-in-out overflow-hidden",
          isMobileMenuOpen ? "max-h-screen opacity-100 py-4 border-t border-gray-100" : "max-h-0 opacity-0 py-0"
        )}
      >
        <nav className="flex flex-col items-center gap-4 px-4 pb-6 pt-2" role="navigation" aria-label="Navegação mobile">
          {siteData.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="w-full rounded-md px-3 py-3 text-center text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary transition-colors"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-primary w-full mt-4"
            onClick={closeMenu}
          >
            Agendar Consulta
          </a>
        </nav>
      </div>
    </header>
  );
}
