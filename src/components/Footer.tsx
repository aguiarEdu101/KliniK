import { Activity, Instagram, Facebook, Linkedin, ArrowUp } from "lucide-react";
import siteData from "@/data/siteData.json";

const socialIcons = {
  Instagram,
  Facebook,
  Linkedin,
};

export default function Footer() {
  const { description, copyright } = siteData.site;
  const { navigation } = siteData;
  const { socialLinks } = siteData.footer;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-1 flex flex-col gap-6">
          <a
            href="#"
            className="flex items-center gap-2 text-2xl font-bold tracking-tight text-white hover:text-primary transition-colors w-fit"
            aria-label="KliniK - Voltar para o início"
          >
            <Activity className="h-8 w-8 text-primary" aria-hidden="true" />
            <span>KliniK</span>
          </a>
          <p className="text-gray-400 leading-relaxed text-sm">
            {description}
          </p>
        </div>

        {/* Links Rápidos */}
        <div className="col-span-1 md:col-span-1">
          <h4 className="text-white font-semibold mb-6">Links Rápidos</h4>
          <ul className="flex flex-col gap-3">
            {navigation.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="hover:text-primary transition-colors text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div className="col-span-1 md:col-span-1">
          <h4 className="text-white font-semibold mb-6">Legal</h4>
          <ul className="flex flex-col gap-3">
            <li>
              <a href="#" className="hover:text-primary transition-colors text-sm">
                Termos de Uso
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-colors text-sm">
                Política de Privacidade
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-colors text-sm">
                Cookies
              </a>
            </li>
          </ul>
        </div>

        {/* Redes Sociais */}
        <div className="col-span-1 md:col-span-1 flex flex-col gap-6">
          <h4 className="text-white font-semibold">Siga-nos</h4>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const IconComponent = socialIcons[link.icon as keyof typeof socialIcons];
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all text-gray-400"
                  aria-label={`Visite nosso ${link.name}`}
                >
                  {IconComponent && <IconComponent className="w-5 h-5" />}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Copyright & Scroll to Top */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-gray-800 gap-4">
        <p className="text-sm text-gray-500 text-center sm:text-left">
          {copyright}
        </p>
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>
    </footer>
  );
}
