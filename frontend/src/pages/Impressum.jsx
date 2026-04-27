export default function Impressum() {
  return (
    <main
      data-testid="impressum-page"
      className="pt-32 pb-24 min-h-screen"
    >
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <p className="eyebrow">Rechtliches</p>
        <h1 className="font-serif-display text-4xl md:text-5xl text-[#F4F0EA] mt-4">
          Impressum
        </h1>

        <div className="mt-12 space-y-10 text-[#F4F0EA] text-sm md:text-base leading-relaxed">
          <section>
            <h2 className="font-serif-display text-2xl text-gold mb-3">
              Angaben gemäß § 5 TMG
            </h2>
            <p>
              Hair Fantasy
              <br />
              Neusser Str. 193
              <br />
              50733 Köln
            </p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl text-gold mb-3">Kontakt</h2>
            <p>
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
              Verantwortlich für den Inhalt
            </h2>
            <p>Hair Fantasy, Neusser Str. 193, 50733 Köln</p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl text-gold mb-3">Haftung für Inhalte</h2>
            <p className="text-[#A39F98]">
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte
              auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
              Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht
              verpflichtet, übermittelte oder gespeicherte fremde Informationen
              zu überwachen oder nach Umständen zu forschen, die auf eine
              rechtswidrige Tätigkeit hinweisen.
            </p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl text-gold mb-3">Urheberrecht</h2>
            <p className="text-[#A39F98]">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht. Die
              Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
