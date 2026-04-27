import { Link } from "react-router-dom";
import { Phone, MapPin } from "lucide-react";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="py-16 md:py-20 bg-[#0A0908] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid md:grid-cols-3 gap-10 md:gap-16">
          <div>
            <Link to="/" className="flex items-baseline gap-2">
              <span className="font-serif-display text-3xl text-[#F4F0EA]">Hair</span>
              <span className="font-serif-display italic text-3xl text-gold">Fantasy</span>
            </Link>
            <p className="text-sm text-[#A39F98] mt-5 max-w-sm leading-relaxed">
              Ihr Friseursalon für moderne Schnitte, Farben und Styling im
              Herzen von Köln-Nippes.
            </p>
          </div>

          <div>
            <p className="eyebrow">Kontakt</p>
            <ul className="mt-5 space-y-3 text-sm text-[#F4F0EA]">
              <li className="flex items-start gap-3">
                <MapPin size={14} strokeWidth={1.5} className="text-gold mt-1" />
                Neusser Str. 193, 50733 Köln
              </li>
              <li className="flex items-start gap-3">
                <Phone size={14} strokeWidth={1.5} className="text-gold mt-1" />
                <a
                  href="tel:+491775444767"
                  data-testid="footer-phone-link"
                  className="hover:text-gold transition-colors tabular"
                >
                  +49 177 5444767
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow">Rechtliches</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  to="/impressum"
                  data-testid="footer-impressum-link"
                  className="text-[#F4F0EA] hover:text-gold transition-colors"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  to="/datenschutz"
                  data-testid="footer-datenschutz-link"
                  className="text-[#F4F0EA] hover:text-gold transition-colors"
                >
                  Datenschutz
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-white/5 my-10" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#A39F98]">
          <p data-testid="copyright">© {year} Hair Fantasy — Friseur Köln</p>
          <p className="tracking-[0.32em] uppercase">
            Made with care in Köln-Nippes
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
