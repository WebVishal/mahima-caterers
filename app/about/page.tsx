import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import AboutUs from "@/components/shared/AboutUs";
import TestimonialsAndTeam from "@/components/shared/Testimonials";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "About Our Indian Wedding Planning Company in Jaipur | Mahima Caterers",
  description:
    "Discover Mahima Caterers—an Indian wedding planning, mandap decoration, and royal catering studio in Jaipur serving over 1,000 celebrations across Rajasthan since 2000.",
  path: "/about",
  keywords: [
    "Indian wedding planning company",
    "Mahima Caterers Jaipur",
    "Wedding planners in Jaipur",
    "Indian wedding caterers Rajasthan",
  ],
  ogImage: "/images/about-royal-feast.jpg",
  ogAlt:
    "Mahima Caterers Jaipur royal Indian wedding banquet display and hospitality heritage",
});

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-ink-900">
      <JsonLd
        data={[
          buildOrganizationSchema(),
          buildLocalBusinessSchema(),
          buildWebPageSchema({
            name: "About Mahima Caterers — Indian Wedding Planning Company in Jaipur",
            description:
              "Over 20 years crafting Indian wedding feasts, mandap decor, and bespoke ceremonies across Jaipur and Rajasthan.",
            path: "/about",
            image: "/images/about-royal-feast.jpg",
          }),
        ]}
      />
      <Header />
      <main className="flex-1 pt-24 sm:pt-28">
        <section className="royal-ivory-canvas py-12 sm:py-16 border-b border-champagne-300/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
              ]}
            />
            <div className="max-w-3xl">
              <p className="font-script text-3xl text-rani-600 mb-1">
                Our Jaipur Heritage
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-maroon-900 leading-[1.12]">
                An Indian Wedding Planning &amp; Culinary Atelier Since 2000
              </h1>
              <p className="mt-4 text-base sm:text-lg text-ink-600 leading-relaxed">
                Headquartered in Jaipur, Mahima Caterers brings together
                seasoned Maharaj chefs, floral mandap artisans, and dedicated
                wedding coordinators to craft heartfelt Indian weddings.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/wedding-planner-jaipur"
                  className="inline-flex items-center gap-2 rounded-full bg-maroon-900 px-6 py-3 text-sm font-semibold text-ivory-50 hover:bg-sindoor-700 transition-colors"
                >
                  <span>Explore Wedding Planning</span>
                  <ArrowRight className="h-4 w-4 text-marigold-300" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-champagne-400 bg-white px-6 py-3 text-sm font-semibold text-maroon-900 hover:bg-marigold-50 transition-colors"
                >
                  <span>Meet Us in Jaipur</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <AboutUs />
        <TestimonialsAndTeam />
      </main>
      <Footer />
    </div>
  );
}
