export default function Datenschutz() {
  return (
    <main
      data-testid="datenschutz-page"
      className="pt-32 pb-24 min-h-screen"
    >
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <p className="eyebrow">Rechtliches</p>
        <h1 className="font-serif-display text-4xl md:text-5xl text-[#F4F0EA] mt-4">
          Datenschutz
        </h1>

        <div className="mt-12 space-y-10 text-[#F4F0EA] text-sm md:text-base leading-relaxed">
          <section>
            <h2 className="font-serif-display text-2xl text-gold mb-3">
              1. Datenschutz auf einen Blick
            </h2>
            <p className="text-[#A39F98]">
              Die folgenden Hinweise geben einen einfachen Überblick darüber,
              was mit Ihren personenbezogenen Daten passiert, wenn Sie diese
              Website besuchen. Personenbezogene Daten sind alle Daten, mit
              denen Sie persönlich identifiziert werden können.
            </p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl text-gold mb-3">
              2. Verantwortliche Stelle
            </h2>
            <p>
              Hair Fantasy
              <br />
              Neusser Str. 193
              <br />
              50733 Köln
              <br />
              Telefon:{" "}
              <a
                href="tel:+491775444767"
                className="hover:text-gold transition-colors"
              >
                +49 177 5444767
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl text-gold mb-3">
              3. Erhebung von Daten auf dieser Website
            </h2>
            <p className="text-[#A39F98]">
              Diese Website erhebt keine personenbezogenen Daten über
              Kontaktformulare, da Terminanfragen ausschließlich telefonisch
              erfolgen. Beim Aufruf der Website werden technisch notwendige
              Server-Logfiles gespeichert (z. B. IP-Adresse, Datum, Uhrzeit),
              die zur Bereitstellung des Angebots benötigt werden.
            </p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl text-gold mb-3">
              4. Eingebettete Dienste (Google Maps)
            </h2>
            <p className="text-[#A39F98]">
              Diese Website nutzt Google Maps zur Darstellung des Standorts.
              Anbieter ist die Google Ireland Limited, Gordon House, Barrow
              Street, Dublin 4, Irland. Beim Aufruf werden Daten an Google
              übertragen. Weitere Informationen finden Sie in der
              Datenschutzerklärung von Google.
            </p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl text-gold mb-3">
              5. Ihre Rechte
            </h2>
            <p className="text-[#A39F98]">
              Sie haben jederzeit das Recht auf Auskunft, Berichtigung,
              Löschung, Einschränkung der Verarbeitung sowie Widerspruch gegen
              die Verarbeitung Ihrer personenbezogenen Daten. Hierzu sowie zu
              weiteren Fragen können Sie sich jederzeit an uns wenden.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
