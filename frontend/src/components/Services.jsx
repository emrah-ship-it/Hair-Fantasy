const SERVICES = [
  { name: "Schneiden (trocken)", desc: "Klassischer Trockenschnitt", price: "18 €" },
  { name: "Schneiden, Waschen & Stylen", desc: "Komplettpaket inkl. Styling", price: "23 €" },
  { name: "Extra: Seiten glatt rasieren", desc: "Saubere Konturen", price: "5 €" },
  { name: "Nass- oder Maschinenrasur", desc: "Klassisch nass oder mit Maschine", price: "16 €" },
  { name: "Nassrasur mit Übergang", desc: "Inkl. fließender Übergang", price: "16 €" },
  { name: "Maschinenschnitt", desc: "Komplett mit Maschine", price: "16 €" },
  { name: "Maschinenschnitt mit Übergang", desc: "Mit fließendem Übergang", price: "18 €" },
  { name: "Kinder", desc: "Unter 14 Jahren (bis 2012)", price: "16 €" },
  { name: "Augenbrauen zupfen (Faden)", desc: "Präzise mit Fadentechnik", price: "12 €" },
  { name: "Haare glätten", desc: "Keratin-Behandlung", price: "ab 40 €" },
  { name: "Bart glätten", desc: "Pflege & Form", price: "ab 20 €" },
  { name: "Haare färben", desc: "Komplett oder Ansatz", price: "ab 40 €" },
  { name: "Bart färben", desc: "Bartfarbe nach Wunsch", price: "ab 20 €" },
  { name: "Heißwachs (Agda)", desc: "Haarentfernung", price: "ab 10 €" },
  { name: "Konturen / Föhnen / Waschen", desc: "Einzelleistungen", price: "ab 8 €" },
];

const SERVICE_IMAGE =
  "https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1400";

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
              Faire, transparente Preise — abgestimmt auf Ihren persönlichen Stil.
              Sprechen Sie uns an, wir beraten Sie gerne.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Sticky image */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative overflow-hidden">
              <img
                src={SERVICE_IMAGE}
                alt="Barber bei der Arbeit"
                className="w-full h-[460px] lg:h-[640px] object-cover"
                data-testid="services-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="eyebrow">Signature</p>
                <p className="font-serif-display text-2xl text-[#F4F0EA] mt-1">
                  Präziser Barber-Cut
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
                  className="py-5 group"
                >
                  <div className="price-row">
                    <div className="min-w-0">
                      <p className="font-serif-display text-xl md:text-2xl text-[#F4F0EA] group-hover:text-gold transition-colors">
                        {s.name}
                      </p>
                      <p className="text-sm text-[#A39F98] mt-1">{s.desc}</p>
                    </div>
                    <span className="leader" />
                    <span className="font-serif-display text-lg md:text-xl text-gold tabular whitespace-nowrap">
                      {s.price}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#A39F98] mt-8 italic">
              Preise inkl. MwSt. Endpreis abhängig von Haarlänge und Aufwand.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
