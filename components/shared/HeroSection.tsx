"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Award,
  MessageCircle,
  UtensilsCrossed,
} from "lucide-react";
import { Reveal, TiltCard } from "@/components/ui/MotionPrimitives";
import {
  FloatingPetals,
  KalashIcon,
  MandalaWatermark,
  ToranGarland,
} from "@/components/ui/IndianMotifs";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-1rem)] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 royal-ivory-canvas overflow-hidden flex items-center"
    >
      {/* Subtle Rajasthani lattice & Mandala watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 royal-lattice-pattern opacity-45"
      />
      <MandalaWatermark className="absolute -top-16 -right-20 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] opacity-60" />
      <MandalaWatermark className="hidden lg:block absolute -bottom-28 -left-24 w-[380px] h-[380px] opacity-40" />

      {/* Subtle floating marigold & rose petals */}
      <FloatingPetals />

      {/* Decorative top marigold toran accent */}
      <div className="absolute top-[64px] sm:top-[68px] inset-x-0 z-10 opacity-85">
        <ToranGarland />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <Reveal direction="up" delay={40}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-champagne-400/70 bg-white/85 backdrop-blur-sm px-4 py-1.5 shadow-sm mb-5">
                <KalashIcon className="h-4 w-4 text-sindoor-600" />
                <span className="font-devanagari text-xs font-semibold text-sindoor-600">
                  शुभ विवाह
                </span>
                <span className="h-3 w-px bg-champagne-300" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-maroon-900">
                  Jaipur Royal Weddings &bull; Est. 2000
                </span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={110}>
              <p className="font-script text-3xl sm:text-4xl text-rani-600 mb-1.5">
                Tradition Woven in Gold &amp; Marigold
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-bold text-ink-900 tracking-tight leading-[1.08]">
                <span className="text-maroon-900">Royal Indian</span>{" "}
                Weddings, Mandaps &amp;{" "}
                <span className="italic font-semibold text-champagne-600">
                  Shahi
                </span>{" "}
                Feasts
              </h1>
            </Reveal>

            <Reveal direction="up" delay={190}>
              <p className="mt-5 text-base sm:text-lg text-ink-500 leading-relaxed max-w-xl mx-auto lg:mx-0">
                From sunlit Haldi courtyards and colorful Mehndi lounges to
                grand Rajasthani palace mandaps and heirloom wedding banquets,
                Mahima Caterers crafts sacred celebrations filled with warmth and
                grandeur.
              </p>
            </Reveal>

            <Reveal direction="up" delay={260}>
              <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <a
                  href="#contact"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-maroon-900 px-7 py-4 text-sm font-semibold tracking-wide text-ivory-50 border border-champagne-400/70 shadow-royal transition-all duration-300 hover:bg-sindoor-700 hover:-translate-y-0.5 hover:shadow-royal-lg"
                >
                  <span>Book Wedding Consultation</span>
                  <ArrowRight className="h-4 w-4 text-marigold-300 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <a
                  href="#functions"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-champagne-400 bg-white/90 backdrop-blur-sm px-7 py-4 text-sm font-semibold tracking-wide text-maroon-900 transition-all duration-300 hover:bg-marigold-50 hover:border-sindoor-600/50 hover:-translate-y-0.5"
                >
                  <span>Explore Wedding Functions</span>
                </a>

                <a
                  href="https://wa.me/919785267056"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700/30 bg-emerald-50/90 px-5 py-4 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </Reveal>

            <Reveal direction="up" delay={330}>
              <div className="mt-10 grid grid-cols-2 gap-4 max-w-lg mx-auto lg:mx-0">
                <div className="rounded-2xl border border-champagne-300/80 bg-white/85 backdrop-blur-sm p-4 text-left shadow-sm transition-all duration-300 hover:border-marigold-400 hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-marigold-100 text-marigold-600 border border-marigold-200">
                      <UtensilsCrossed className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-serif text-base font-bold text-ink-900">
                        Shahi Daawat Catering
                      </h2>
                      <p className="text-xs text-ink-500">
                        Marwari, Mughlai &amp; live counters
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-champagne-300/80 bg-white/85 backdrop-blur-sm p-4 text-left shadow-sm transition-all duration-300 hover:border-sindoor-500/50 hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rani-100 text-rani-600 border border-rani-200">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-serif text-base font-bold text-ink-900">
                        1,000+ Shubh Vivah
                      </h2>
                      <p className="text-xs text-ink-500">
                        20+ years in Jaipur &amp; Rajasthan
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Layered Jharokha Indian Wedding Visual */}
          <div className="lg:col-span-6">
            <Reveal direction="scale" delay={160}>
              <div className="relative mx-auto max-w-lg lg:max-w-none pb-8 sm:pb-12 lg:pb-8">
                {/* Outer Royal Champagne Ornamental Arch */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -inset-3 rounded-3xl jharokha-arch border-2 border-champagne-400/60 bg-gradient-to-br from-marigold-100/40 via-transparent to-rani-100/40 rotate-1 pointer-events-none"
                />

                <TiltCard
                  intensity={5}
                  className="relative rounded-3xl jharokha-arch border-2 border-champagne-400 bg-white p-2.5 sm:p-3 shadow-royal-lg"
                >
                  <div className="relative aspect-[4/3.6] sm:aspect-[4/3.5] w-full overflow-hidden jharokha-arch">
                    <Image
                      src="/images/hero-royal-mandap.jpg"
                      alt="Grand Rajasthani heritage courtyard mandap adorned with red roses, marigold garlands, and brass chandeliers"
                      fill
                      priority
                      sizes="(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 580px"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/65 via-transparent to-transparent" />

                    {/* Top Floating Crest */}
                    <div className="absolute top-5 right-5 rounded-2xl border border-champagne-300/60 bg-ivory-50/92 backdrop-blur-md px-4 py-2 shadow-lg animate-float-gentle">
                      <p className="font-devanagari text-[11px] font-semibold text-sindoor-600">
                        शाही मंडप एवं सज्जा
                      </p>
                      <p className="font-serif text-sm sm:text-base font-bold text-maroon-900">
                        Royal Mandap Atelier
                      </p>
                    </div>

                    {/* Bottom Caption */}
                    <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-[260px] rounded-2xl border border-champagne-300/35 bg-maroon-950/78 backdrop-blur-md p-4 text-ivory-50">
                      <p className="font-script text-2xl text-marigold-300 leading-none">
                        Palace Celebrations
                      </p>
                      <p className="mt-1 text-xs text-ivory-100/90">
                        Marigold torans, jharokha arches &amp; royal catering
                        across Jaipur.
                      </p>
                    </div>
                  </div>
                </TiltCard>

                {/* Overlapping Couple Varmala Card */}
                <div className="hidden sm:block absolute -bottom-2 -left-4 lg:-left-8 w-44 md:w-48 rounded-2xl border-2 border-champagne-400 bg-white p-2 shadow-royal animate-float-slow">
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl">
                    <Image
                      src="/images/hero-couple-varmala.jpg"
                      alt="Indian bride in crimson bridal lehenga and groom in ivory sherwani during varmala ceremony"
                      fill
                      sizes="210px"
                      className="object-cover"
                    />
                  </div>
                  <div className="px-1.5 pt-2 pb-1">
                    <p className="font-serif text-sm font-bold text-maroon-900">
                      Varmala &amp; Pheras
                    </p>
                    <p className="text-[11px] text-ink-500">
                      Sacred rituals, styled with love
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Scroll Prompt */}
        <div className="mt-10 hidden sm:flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to Our Heritage"
            className="inline-flex flex-col items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-ink-500 hover:text-maroon-900 transition-colors"
          >
            <span>Discover Our Heritage</span>
            <ArrowDown className="h-4 w-4 text-marigold-600 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
