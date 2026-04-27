import Hero from "../components/Hero";
import Welcome from "../components/Welcome";
import Services from "../components/Services";
import Features from "../components/Features";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <main data-testid="home-page">
      <Hero />
      <Welcome />
      <Services />
      <Features />
      <Contact />
    </main>
  );
}
