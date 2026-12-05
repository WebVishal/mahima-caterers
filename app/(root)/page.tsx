import type { Metadata } from "next";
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
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildFAQSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebPageSchema,
  buildWebSiteSchema,
} from "@/lib/seo";
import { HOMEPAGE_FAQS } from "@/lib/wedding-data";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title:
    "Indian Wedding Planner, Mandap Decor & Catering in Jaipur | Mahima Caterers",
  description:
    "Mahima Caterers is a trusted Indian wedding planner, mandap decorator, and royal wedding caterer in Jaipur since 2000. Bespoke Haldi, Mehndi, Sangeet, and Rajasthan destination weddings.",
  path: "/",
  keywords: [
    "Indian wedding planner",
    "Luxury wedding planner in Jaipur",
    "Wedding decorators in Jaipur",
    "Wedding mandap decoration",
    "Destination wedding planner in Rajasthan",
    "Indian wedding catering Jaipur",
  ],
  ogImage: "/images/hero-royal-mandap.jpg",
  ogAlt:
    "Rajasthani royal wedding mandap with marigold and rose garlands designed by Mahima Caterers Jaipur",
});

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-ink-900">
      <JsonLd
        data={[
          buildOrganizationSchema(),
          buildLocalBusinessSchema(),
          buildWebSiteSchema(),
          buildWebPageSchema({
            name: "Mahima Caterers — Indian Wedding Planner & Mandap Decor in Jaipur",
            description:
              "Bespoke Indian wedding planning, mandap decoration, Haldi-Mehndi-Sangeet styling, and royal wedding catering in Jaipur and Rajasthan.",
            path: "/",
            image: "/images/hero-royal-mandap.jpg",
          }),
          buildFAQSchema(HOMEPAGE_FAQS),
        ]}
      />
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
