import CategorySection from "./components/CategorySection";
import HeroSection from "./herosection/page";

export default function LandingPage() {
  return (
    <main className="bg-slate-100">
      <HeroSection />
      <CategorySection />
    </main>
  );
}
