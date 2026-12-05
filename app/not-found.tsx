import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, Phone } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { DiyaDivider, KalashIcon } from "@/components/ui/IndianMotifs";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The wedding celebration page you were looking for could not be found. Explore Mahima Caterers Jaipur services and wedding gallery.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-ink-900">
      <Header />
      <main className="flex-1 flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 royal-ivory-canvas">
        <div className="max-w-2xl w-full rounded-3xl border-2 border-champagne-300 bg-white/95 p-8 sm:p-12 text-center shadow-royal-lg">
          <div className="inline-flex items-center gap-2 rounded-full border border-champagne-300 bg-ivory-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-sindoor-600 mb-4">
            <KalashIcon className="h-4 w-4" />
            <span>404 &bull; Page Not Found</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-maroon-900">
            Let Us Guide You Back to Our Atelier
          </h1>
          <DiyaDivider className="my-5" />
          <p className="text-base text-ink-600 leading-relaxed max-w-lg mx-auto">
            The page you requested may have moved or is no longer available.
            Explore our Indian wedding planning, mandap decoration, and royal
            catering services below.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-maroon-900 px-7 py-3.5 text-sm font-semibold text-ivory-50 border border-champagne-400/60 hover:bg-sindoor-700 transition-colors"
            >
              <Home className="h-4 w-4 text-marigold-300" />
              <span>Return to Homepage</span>
            </Link>
            <Link
              href="/wedding-planner-jaipur"
              className="inline-flex items-center gap-2 rounded-full border border-champagne-400 bg-white px-6 py-3.5 text-sm font-semibold text-maroon-900 hover:bg-marigold-50 transition-colors"
            >
              <span>Wedding Planning</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-champagne-400 bg-white px-6 py-3.5 text-sm font-semibold text-maroon-900 hover:bg-marigold-50 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
