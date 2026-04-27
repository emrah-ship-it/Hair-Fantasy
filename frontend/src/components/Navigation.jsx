import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#leistungen", label: "Leistungen" },
  { href: "#warum-wir", label: "Warum wir" },
  { href: "#oeffnungszeiten", label: "Öffnungszeiten" },
  { href: "#kontakt", label: "Kontakt" },
];

export const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || !isHome ? "glass-header" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 h-20 flex items-center justify-between">
        <Link to="/" data-testid="brand-logo" className="flex items-baseline gap-2">
          <span className="font-serif-display text-2xl md:text-3xl tracking-tight text-[#F4F0EA]">
            Hair
          </span>
          <span className="font-serif-display italic text-2xl md:text-3xl text-gold">
            Fantasy
          </span>
        </Link>

        {isHome && (
          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link"
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3">
          <a
            href="tel:+491775444767"
            data-testid="header-call-button"
            className="hidden sm:inline-flex btn-gold"
          >
            <Phone size={14} strokeWidth={1.8} />
            Termin vereinbaren
          </a>
          {isHome && (
            <button
              data-testid="mobile-menu-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 text-[#F4F0EA] hover:text-gold transition-colors"
              aria-label="Menü öffnen"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      {isHome && mobileOpen && (
        <div
          data-testid="mobile-menu"
          className="md:hidden glass-header border-t border-white/5"
        >
          <div className="px-6 py-6 flex flex-col gap-5">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="nav-link"
                data-testid={`mobile-nav-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+491775444767"
              data-testid="mobile-call-button"
              className="btn-gold justify-center mt-2"
            >
              <Phone size={14} strokeWidth={1.8} />
              Termin vereinbaren
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;
