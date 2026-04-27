const SERVICES = [
  { name: "Damenhaarschnitt", desc: "Schnitt, Waschen & Föhnen", price: "ab 38 €" },
  { name: "Herrenhaarschnitt", desc: "Klassisch oder modern", price: "ab 22 €" },
  { name: "Kinderhaarschnitt", desc: "Bis 12 Jahre", price: "ab 15 €" },
  { name: "Färben & Tönung", desc: "Ansatz oder komplett", price: "ab 45 €" },
  { name: "Strähnen / Balayage", desc: "Highlights, Babylights, Balayage", price: "ab 75 €" },
  { name: "Styling & Föhnen", desc: "Für jeden Anlass", price: "ab 25 €" },
  { name: "Augenbrauen & Pflege", desc: "Zupfen & in Form bringen", price: "ab 10 €" },
  { name: "Hochsteckfrisuren", desc: "Hochzeit, Gala, Events", price: "ab 65 €" },
];

const SERVICE_IMAGE =
  "https://images.unsplash.com/photo-1605980766335-d3a41c7332a1?auto=format&fit=crop&w=1400&q=80";

export const Services = () => {
  return (
    <section
      id="leistungen"
      data-testid="services-section"
      className="py-24 md:py-32 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-4">
            <p className="eyebrow">02 — Leistungen</p>
          </div>
          <div className="md:col-span-8">
            <h2
              data-testid="services-heading"
              className="font-serif-display text-4xl md:text-5xl lg:text-6xl text-[#F4F0EA] leading-tight"
            >
              Unsere Leistungen <span className="italic text-gold">& Preise</span>
            </h2>
            <p className="text-[#A39F98] mt-6 max-w-2xl">
              Eine sorgfältig kuratierte Auswahl an Behandlungen — abgestimmt
              auf Ihren persönlichen Stil. Endpreise nach individueller Beratung.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Sticky image */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative overflow-hidden">
              <img
                src={SERVICE_IMAGE}
                alt="Balayage Highlights"
                className="w-full h-[460px] lg:h-[640px] object-cover"
                data-testid="services-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="eyebrow">Signature</p>
                <p className="font-serif-display text-2xl text-[#F4F0EA] mt-1">
                  Balayage & Farbe
                </p>
              </div>
            </div>
          </div>

          {/* Price list */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-white/5" data-testid="services-list">
              {SERVICES.map((s, idx) => (
                <li
                  key={s.name}
                  data-testid={`service-item-${idx}`}
                  className="py-6 group"
                >
                  <div className="price-row">
                    <div>
                      <p className="font-serif-display text-2xl md:text-3xl text-[#F4F0EA] group-hover:text-gold transition-colors">
                        {s.name}
                      </p>
                      <p className="text-sm text-[#A39F98] mt-1">{s.desc}</p>
                    </div>
                    <span className="leader" />
                    <span className="font-serif-display text-xl md:text-2xl text-gold tabular whitespace-nowrap">
                      {s.price}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#A39F98] mt-8 italic">
              * Beispielpreise. Endpreis abhängig von Haarlänge, Aufwand und individuellen Wünschen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
