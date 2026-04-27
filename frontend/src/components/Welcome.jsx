export const Welcome = () => {
  return (
    <section
      id="willkommen"
      data-testid="welcome-section"
      className="py-24 md:py-32 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <p className="eyebrow">01 — Willkommen</p>
        </div>
        <div className="md:col-span-8">
          <h2
            data-testid="welcome-heading"
            className="font-serif-display text-4xl md:text-5xl lg:text-6xl text-[#F4F0EA] leading-tight"
          >
            Willkommen bei <span className="italic text-gold">Hair Fantasy</span> –
            Ihrem Friseursalon in Köln.
          </h2>
          <p className="text-base md:text-lg text-[#A39F98] mt-8 max-w-2xl leading-relaxed">
            Bei uns stehen Beratung, Qualität und ein perfektes Ergebnis im
            Mittelpunkt. Egal ob Haarschnitt, Farbe oder Styling — wir holen
            das Beste aus Ihrem Look heraus. Tauchen Sie ein in eine
            Atmosphäre, die Sie inspiriert und entspannt zurücklässt.
          </p>
          <div className="mt-10 flex flex-wrap gap-10 text-sm">
            <div>
              <p className="font-serif-display text-4xl text-gold tabular">15+</p>
              <p className="text-[#A39F98] mt-1 tracking-wide">Jahre Erfahrung</p>
            </div>
            <div>
              <p className="font-serif-display text-4xl text-gold tabular">8</p>
              <p className="text-[#A39F98] mt-1 tracking-wide">Premium Leistungen</p>
            </div>
            <div>
              <p className="font-serif-display text-4xl text-gold tabular">★★★★★</p>
              <p className="text-[#A39F98] mt-1 tracking-wide">Geliebt in Nippes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
