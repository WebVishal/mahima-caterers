import AboutUs from "@/components/shared/AboutUs";
import Contact from "@/components/shared/Contact";
import Decorations from "@/components/shared/Decorations";
import FAQ from "@/components/shared/FAQ";
import Footer from "@/components/shared/Footer";
import Gallery from "@/components/shared/Gallery";
import Header from "@/components/shared/Header";
import HeroSection from "@/components/shared/HeroSection";
import Services from "@/components/shared/Services";
import TestimonialsAndTeam from "@/components/shared/Testimonials";
import WeddingFunctions from "@/components/shared/WeddingFunctions";
import WeddingPlanning from "@/components/shared/WeddingPlanning";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-ink-900">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutUs />
        <Services />
        <WeddingFunctions />
        <WeddingPlanning />
        <Decorations />
        <Gallery />
        <TestimonialsAndTeam />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
