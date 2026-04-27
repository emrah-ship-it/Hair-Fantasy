import { Phone, MapPin, ArrowDown } from "lucide-react";

const HERO_IMAGE =
  "https://images.pexels.com/photos/7195803/pexels-photo-7195803.jpeg";

export const Hero = () => {
  return (
    <section
      data-testid="hero-section"
      className="relative min-h-[100vh] w-full flex items-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Hair Fantasy Salon Interieur"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pb-24 md:pb-32 pt-40 w-full">
        <div className="max-w-3xl">
          <p className="eyebrow fade-up" data-testid="hero-eyebrow">
            Friseursalon · Köln-Nippes
          </p>
          <h1
            data-testid="hero-heading"
            className="font-serif-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-[#F4F0EA] mt-6 leading-[1.02] fade-up delay-1"
          >
            Hair <span className="italic text-gold">Fantasy</span>
            <br />
            <span className="text-[#F4F0EA]/85 text-4xl sm:text-5xl lg:text-6xl">
              Ihr Stil. Unsere Leidenschaft.
            </span>
          </h1>
          <p
            data-testid="hero-subheading"
            className="text-base md:text-lg text-[#A39F98] mt-8 max-w-2xl fade-up delay-2"
          >
            Professionelle Haarschnitte, moderne Farbtechniken und Styling für
            Damen und Herren — mitten im Herzen von Köln-Nippes.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-10 fade-up delay-3">
            <a
              href="tel:+491775444767"
              data-testid="hero-call-button"
              className="btn-gold"
            >
              <Phone size={14} strokeWidth={1.8} />
              Jetzt Termin vereinbaren
            </a>
            <a
              href="#leistungen"
              data-testid="hero-services-button"
              className="btn-outline-gold"
            >
              Leistungen entdecken
            </a>
          </div>

          <div
            className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-12 text-sm text-[#A39F98] fade-up delay-4"
            data-testid="hero-meta"
          >
            <span className="flex items-center gap-2">
              <MapPin size={14} strokeWidth={1.5} className="text-gold" />
              Neusser Str. 193, 50733 Köln
            </span>
            <span className="flex items-center gap-2">
              <Phone size={14} strokeWidth={1.5} className="text-gold" />
              +49 177 5444767
            </span>
          </div>
        </div>

        <a
          href="#willkommen"
          data-testid="hero-scroll-indicator"
          className="hidden md:flex absolute bottom-10 right-12 text-[#A39F98] hover:text-gold transition-colors items-center gap-3 text-xs tracking-[0.32em] uppercase"
        >
          Scrollen
          <ArrowDown size={14} strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
