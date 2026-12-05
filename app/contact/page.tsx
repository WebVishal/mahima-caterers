import React from "react";
import type { Metadata } from "next";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import Contact from "@/components/shared/Contact";
import FAQ from "@/components/shared/FAQ";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildFAQSchema,
  buildLocalBusinessSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { HOMEPAGE_FAQS } from "@/lib/wedding-data";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title:
    "Contact Wedding Planner & Caterer in Jaipur | Mahima Caterers Location",
  description:
    "Contact Mahima Caterers at Tonk Phatak, Jaipur (+91 97852 67056) for Indian wedding planning, mandap decoration, and bespoke catering quotes across Rajasthan.",
  path: "/contact",
  keywords: [
    "Wedding planner contact Jaipur",
    "Mahima Caterers Jaipur address",
    "Wedding decorator contact Tonk Phatak Jaipur",
    "Book Indian wedding catering Jaipur",
  ],
  ogImage: "/images/decor-royal-entrance.jpg",
  ogAlt:
    "Traditional Indian wedding welcome gate and consultation invitation at Mahima Caterers Jaipur",
});

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-ink-900">
      <JsonLd
        data={[
          buildLocalBusinessSchema(),
          buildWebPageSchema({
            name: "Contact Mahima Caterers — Wedding Planner & Decorator in Jaipur",
            description:
              "Visit our Jaipur studio at Shop No B57, Ambedkar Nagar, Imli Phatak, Tonk Phatak or call +91 97852 67056 for wedding enquiries.",
            path: "/contact",
            image: "/images/decor-royal-entrance.jpg",
          }),
          buildFAQSchema(HOMEPAGE_FAQS),
        ]}
      />
      <Header />
      <main className="flex-1 pt-24 sm:pt-28">
        <section className="royal-ivory-canvas py-12 sm:py-14 border-b border-champagne-300/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Contact Us", path: "/contact" },
              ]}
            />
            <div className="max-w-3xl">
              <p className="font-script text-3xl text-rani-600 mb-1">
                Namaste &amp; Welcome
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-maroon-900 leading-[1.12]">
                Contact Our Jaipur Wedding Planners &amp; Decorators
              </h1>
              <p className="mt-4 text-base sm:text-lg text-ink-600 leading-relaxed">
                Reach out by form, phone (+91 97852 67056), or WhatsApp to
                schedule a wedding tasting and mandap design consultation at our
                Tonk Phatak, Jaipur studio.
              </p>
            </div>
          </div>
        </section>

        <Contact />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
