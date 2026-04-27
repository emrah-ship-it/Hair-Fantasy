import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";

const HOURS = [
  { day: "Montag — Freitag", time: "09:00 — 19:00" },
  { day: "Samstag", time: "09:00 — 18:00" },
  { day: "Sonntag", time: "Geschlossen", closed: true },
];

export const Contact = () => {
  return (
    <>
      {/* Öffnungszeiten + Kontakt */}
      <section
        id="oeffnungszeiten"
        data-testid="hours-contact-section"
        className="py-24 md:py-32 border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-4">
              <p className="eyebrow">04 — Besuchen Sie uns</p>
            </div>
            <div className="md:col-span-8">
              <h2
                data-testid="contact-heading"
                className="font-serif-display text-4xl md:text-5xl lg:text-6xl text-[#F4F0EA] leading-tight"
              >
                Kontakt <span className="italic text-gold">& Anfahrt</span>
              </h2>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Info card */}
            <div
              id="kontakt"
              data-testid="contact-card"
              className="hf-card p-8 md:p-12 flex flex-col justify-between min-h-[480px]"
            >
              <div>
                <div className="flex items-start gap-4">
                  <Clock size={20} strokeWidth={1.4} className="text-gold mt-1" />
                  <div className="flex-1">
                    <p className="eyebrow">Öffnungszeiten</p>
                    <ul className="mt-5 space-y-3" data-testid="hours-list">
                      {HOURS.map((h) => (
                        <li
                          key={h.day}
                          className="flex justify-between items-baseline text-base"
                        >
                          <span className="text-[#F4F0EA]">{h.day}</span>
                          <span
                            className={`tabular ${
                              h.closed ? "text-[#A39F98] italic" : "text-gold"
                            }`}
                          >
                            {h.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="h-px bg-white/5 my-10" />

                <div className="flex items-start gap-4">
                  <MapPin size={20} strokeWidth={1.4} className="text-gold mt-1" />
                  <div>
                    <p className="eyebrow">Adresse</p>
                    <p className="font-serif-display text-2xl md:text-3xl text-[#F4F0EA] mt-3 leading-tight">
                      Hair Fantasy
                      <br />
                      Neusser Str. 193
                      <br />
                      50733 Köln
                    </p>
                  </div>
                </div>

                <div className="h-px bg-white/5 my-10" />

                <div className="flex items-start gap-4">
                  <Phone size={20} strokeWidth={1.4} className="text-gold mt-1" />
                  <div>
                    <p className="eyebrow">Telefon</p>
                    <a
                      href="tel:+491775444767"
                      data-testid="contact-phone-link"
                      className="font-serif-display text-2xl md:text-3xl text-[#F4F0EA] hover:text-gold transition-colors mt-3 inline-block tabular"
                    >
                      +49 177 5444767
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-10">
                <a
                  href="tel:+491775444767"
                  data-testid="contact-call-button"
                  className="btn-gold"
                >
                  <Phone size={14} strokeWidth={1.8} />
                  Termin vereinbaren
                </a>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Neusser+Str.+193%2C+50733+K%C3%B6ln"
                  target="_blank"
                  rel="noreferrer noopener"
                  data-testid="directions-link"
                  className="btn-outline-gold"
                >
                  <ExternalLink size={14} strokeWidth={1.8} />
                  Route planen
                </a>
              </div>
            </div>

            {/* Map */}
            <div
              data-testid="map-container"
              className="relative overflow-hidden border border-white/5 min-h-[480px] bg-[#141311]"
            >
              <iframe
                title="Hair Fantasy Standort Köln-Nippes"
                src="https://www.google.com/maps?q=Neusser+Str.+193,+50733+K%C3%B6ln&output=embed"
                className="w-full h-full absolute inset-0 map-dark"
                style={{ border: 0, minHeight: 480 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                data-testid="map-iframe"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
