import { Sparkles, MessageCircle, Leaf, Users, MapPin } from "lucide-react";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Moderne Styles & Trends",
    desc: "Wir verbinden klassisches Handwerk mit aktuellen Looks aus Paris, Mailand und New York.",
  },
  {
    icon: MessageCircle,
    title: "Individuelle Beratung",
    desc: "Wir hören zu, beraten ehrlich und entwickeln einen Look, der wirklich zu Ihnen passt.",
  },
  {
    icon: Leaf,
    title: "Professionelle Produkte",
    desc: "Hochwertige Pflege- und Farbprodukte für gesundes, glänzendes Haar.",
  },
  {
    icon: Users,
    title: "Freundliches Team",
    desc: "Erfahrene Stylisten, herzliche Atmosphäre — bei uns fühlen Sie sich zuhause.",
  },
  {
    icon: MapPin,
    title: "Zentrale Lage",
    desc: "Direkt an der Neusser Straße in Köln-Nippes – bestens erreichbar mit Bahn und Bus.",
  },
];

const FEATURE_IMAGE =
  "https://images.pexels.com/photos/5509059/pexels-photo-5509059.jpeg?auto=compress&cs=tinysrgb&w=1400";

export const Features = () => {
  return (
    <section
      id="warum-wir"
      data-testid="features-section"
      className="py-24 md:py-32 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-4">
            <p className="eyebrow">03 — Warum Hair Fantasy</p>
          </div>
          <div className="md:col-span-8">
            <h2
              data-testid="features-heading"
              className="font-serif-display text-4xl md:text-5xl lg:text-6xl text-[#F4F0EA] leading-tight"
            >
              Mehr als nur ein <span className="italic text-gold">Friseurbesuch.</span>
            </h2>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {/* Big image card */}
          <div
            className="md:col-span-3 md:row-span-2 relative overflow-hidden h-[420px] md:h-auto min-h-[480px]"
            data-testid="features-image-card"
          >
            <img
              src={FEATURE_IMAGE}
              alt="Barber bei der Arbeit"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="eyebrow">Handwerk · Herz · Hingabe</p>
              <p className="font-serif-display text-3xl md:text-4xl text-[#F4F0EA] mt-3 leading-tight">
                Jeder Schnitt ein Kunstwerk —<br />
                <span className="italic text-gold">jeder Kunde ein Versprechen.</span>
              </p>
            </div>
          </div>

          {/* Feature cards */}
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            const sizeClass = i === 0 || i === 3 ? "md:col-span-3" : "md:col-span-3";
            return (
              <div
                key={f.title}
                data-testid={`feature-card-${i}`}
                className={`hf-card p-8 md:p-10 ${sizeClass}`}
              >
                <Icon size={28} strokeWidth={1.4} className="text-gold" />
                <h3 className="font-serif-display text-2xl md:text-3xl text-[#F4F0EA] mt-6">
                  {f.title}
                </h3>
                <p className="text-sm text-[#A39F98] mt-3 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
