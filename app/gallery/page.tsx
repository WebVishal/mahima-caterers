import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import Gallery from "@/components/shared/Gallery";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildImageGallerySchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { GALLERY_PHOTOS } from "@/lib/wedding-data";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "Indian Wedding Decoration Ideas & Portfolio Gallery | Mahima Caterers",
  description:
    "Browse Indian wedding decoration ideas by Mahima Caterers in Jaipur: royal mandaps, Haldi marigold curtains, Mehndi lounges, Sangeet stages, and Shahi catering spreads.",
  path: "/gallery",
  keywords: [
    "Indian wedding decoration ideas",
    "Wedding mandap photos Jaipur",
    "Haldi Mehndi decor ideas",
    "Indian wedding stage gallery",
  ],
  ogImage: "/images/gallery-bridal-entry.jpg",
  ogAlt:
    "Indian bride entering under phoolon ki chadar floral canopy at a Jaipur wedding",
});

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-ink-900">
      <JsonLd
        data={[
          buildWebPageSchema({
            name: "Indian Wedding Decoration Ideas & Portfolio Gallery",
            description:
              "Explore authentic Indian wedding mandaps, Haldi-Mehndi courtyards, Sangeet stages, and catering displays.",
            path: "/gallery",
            image: "/images/gallery-bridal-entry.jpg",
          }),
          buildImageGallerySchema(GALLERY_PHOTOS),
        ]}
      />
      <Header />
      <main className="flex-1 pt-24 sm:pt-28">
        <section className="royal-ivory-canvas py-12 sm:py-14 border-b border-champagne-300/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Wedding Gallery", path: "/gallery" },
              ]}
            />
            <div className="max-w-3xl">
              <p className="font-script text-3xl text-rani-600 mb-1">
                Captured Celebrations
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-maroon-900 leading-[1.12]">
                Indian Wedding Decoration Ideas &amp; Portfolio
              </h1>
              <p className="mt-4 text-base sm:text-lg text-ink-600 leading-relaxed">
                Explore real-world inspired wedding mandaps, floral welcome
                torans, sunlit Haldi setups, colorful Mehndi lounges, Sangeet
                stages, and royal banquet counters curated in Jaipur.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/mandap-decoration"
                  className="inline-flex items-center gap-2 rounded-full bg-maroon-900 px-6 py-3 text-sm font-semibold text-ivory-50 hover:bg-sindoor-700 transition-colors"
                >
                  <span>Mandap Decoration</span>
                  <ArrowRight className="h-4 w-4 text-marigold-300" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-champagne-400 bg-white px-6 py-3 text-sm font-semibold text-maroon-900 hover:bg-marigold-50 transition-colors"
                >
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Gallery hideHeading />
      </main>
      <Footer />
    </div>
  );
}
