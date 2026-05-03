const SERVICES = [
  { name: "Damenhaarschnitt", desc: "Schnitt, Waschen & Föhnen" },
  { name: "Herrenhaarschnitt", desc: "Klassisch oder modern" },
  { name: "Kinderhaarschnitt", desc: "Bis 12 Jahre" },
  { name: "Färben & Tönung", desc: "Ansatz oder komplett" },
  { name: "Strähnen / Balayage", desc: "Highlights, Babylights, Balayage" },
  { name: "Styling & Föhnen", desc: "Für jeden Anlass" },
  { name: "Augenbrauen & Pflege", desc: "Zupfen & in Form bringen" },
  { name: "Hochsteckfrisuren", desc: "Hochzeit, Gala, Events" },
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
              Unsere <span className="italic text-gold">Leistungen</span>
            </h2>
            <p className="text-[#A39F98] mt-6 max-w-2xl">
              Eine sorgfältig kuratierte Auswahl an Behandlungen — abgestimmt
              auf Ihren persönlichen Stil. Preise nach individueller Beratung.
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

          {/* Services list */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-white/5" data-testid="services-list">
              {SERVICES.map((s, idx) => (
                <li
                  key={s.name}
                  data-testid={`service-item-${idx}`}
                  className="py-6 group"
                >
                  <div>
                    <p className="font-serif-display text-2xl md:text-3xl text-[#F4F0EA] group-hover:text-gold transition-colors">
                      {s.name}
                    </p>
                    <p className="text-sm text-[#A39F98] mt-1">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#A39F98] mt-8 italic">
              Endpreis abhängig von Haarlänge, Aufwand und individuellen Wünschen.
              Sprechen Sie uns an — wir beraten Sie gerne persönlich.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
