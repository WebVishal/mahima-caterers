"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  CalendarHeart,
  Check,
  Coins,
  MapPinned,
  Sparkles,
  Users,
} from "lucide-react";
import {
  Reveal,
  SectionHeading,
  TiltCard,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const PLANNING_PILLARS = [
  {
    icon: CalendarHeart,
    title: "Customized Planning",
    description:
      "Personalized ritual schedules, lagan patrika timelines, and bespoke wedding moodboards.",
    accent: "bg-sindoor-500/10 text-sindoor-600 border-sindoor-500/20",
  },
  {
    icon: Coins,
    title: "Budget Management",
    description:
      "Transparent allocation across catering, mandap decor, and multi-day hospitality.",
    accent: "bg-marigold-100 text-marigold-600 border-marigold-200",
  },
  {
    icon: Users,
    title: "Vendor Coordination",
    description:
      "Seamless orchestration with floral artisans, pandits, mehendi artists, and musicians.",
    accent: "bg-emerald-100 text-emerald-700 border-emerald-200",
  },
];

const POPULAR_THEMES = [
  {
    name: "Rajwadi Palace Heritage",
    palette: "Maroon, Marigold & Antique Gold",
    tone: "bg-maroon-900 text-marigold-200 border-champagne-400/50",
  },
  {
    name: "Mughal Floral Garden",
    palette: "Ivory, Emerald & Crimson Rose",
    tone: "bg-emerald-900 text-ivory-50 border-emerald-200/40",
  },
  {
    name: "Sunlit Marigold Utsav",
    palette: "Saffron, Haldi Yellow & Mogra",
    tone: "bg-marigold-100 text-maroon-900 border-marigold-300",
  },
  {
    name: "Modern Pastel Luxury",
    palette: "Rani Pink, Peach & Champagne",
    tone: "bg-rani-100 text-maroon-900 border-rani-200",
  },
];

const PACKAGES = [
  {
    id: "Silver Package",
    name: "Silver",
    subtitle: "Intimate Vivah",
    tagline:
      "Graceful catering & floral essentials for intimate ceremonies, Roka, and family dinners.",
    featured: false,
    features: [
      "Traditional Menu Selection",
      "Uniformed Hospitality Staff",
      "Marigold & Floral Table Accents",
      "Welcome Drink & Tilak Arrangement",
    ],
  },
  {
    id: "Gold Package",
    name: "Gold",
    subtitle: "Most Popular",
    tagline:
      "Our signature royal wedding suite blending multi-cuisine dining with themed mandap decor.",
    featured: true,
    features: [
      "Premium Multi-Cuisine Shahi Menu",
      "Master Maharaj & Service Brigade",
      "Themed Floral & Mandap Decoration",
      "Live Chaat & Mithai Counters",
      "Dedicated Wedding Coordinator",
    ],
  },
  {
    id: "Platinum Package",
    name: "Platinum",
    subtitle: "Royal Palace Suite",
    tagline:
      "Grand destination & palace production with architectural mandaps and international gastronomy.",
    featured: false,
    features: [
      "Luxury Bespoke Tasting Menu",
      "Elite White-Glove Hospitality Team",
      "Jharokha Mandap & Chandelier Lighting",
      "International & Heritage Live Stations",
      "Full Multi-Day Ritual Choreography",
    ],
  },
];

const WeddingPlanning = () => {
  const handleSelectPackage = (packageName: string) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("mahima:select-package", { detail: packageName })
      );
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="wedding"
      className="relative py-20 sm:py-24 lg:py-28 bg-ivory-100/80 border-y border-champagne-300/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Wedding Planning & Themes"
            devanagariAccent="राजसी विवाह योजना"
            scriptAccent="Your Dream Vivah, Our Craft"
            title="Royal & Destination Wedding Experiences"
            subtitle="Whether an intimate courtyard ceremony or a grand Jaipur palace destination wedding, we harmonize tradition, decor, and hospitality."
          />
        </Reveal>

        {/* 3 Planning Pillars */}
        <div className="mt-14 grid md:grid-cols-3 gap-6 lg:gap-8">
          {PLANNING_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} direction="up" delay={idx * 90}>
                <div className="h-full rounded-3xl border border-champagne-300/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-royal">
                  <div
                    className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${pillar.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-ink-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-500 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Royal Palace Destination & Popular Themes Feature Banner */}
        <Reveal direction="up" delay={120}>
          <div className="mt-14 rounded-[2rem] border-2 border-champagne-300 bg-white p-5 sm:p-8 shadow-royal">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-champagne-300">
                  <Image
                    src="/images/venue-jaipur-palace.jpg"
                    alt="Jaipur heritage sandstone palace courtyard prepared for a royal Indian destination wedding"
                    fill
                    sizes="(max-width: 1024px) 92vw, 560px"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-maroon-900/85 border border-champagne-300/60 px-4 py-1.5 text-xs font-semibold text-champagne-100 backdrop-blur-sm">
                    <MapPinned className="h-3.5 w-3.5 text-marigold-300" />
                    <span>Jaipur &bull; Udaipur &bull; Jodhpur &bull; Pushkar</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sindoor-600">
                    Popular Indian Wedding Themes
                  </span>
                  <h3 className="mt-1 font-serif text-3xl font-bold text-ink-900">
                    Heritage Palaces &amp; Signature Moodboards
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-ink-500 leading-relaxed">
                    From pink-sandstone Jaipur havelis and lakeside courtyards
                    to luxury banquet lawns, we adapt your chosen theme seamlessly
                    to each venue.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {POPULAR_THEMES.map((theme) => (
                    <div
                      key={theme.name}
                      className={`rounded-2xl border p-4 ${theme.tone}`}
                    >
                      <p className="font-serif text-lg font-bold leading-snug">
                        {theme.name}
                      </p>
                      <p className="mt-1 text-xs opacity-85">{theme.palette}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Wedding Packages */}
        <div className="mt-20 sm:mt-24">
          <Reveal direction="up">
            <div className="text-center max-w-xl mx-auto mb-12">
              <p className="font-script text-3xl text-rani-600 mb-1">
                Curated Wedding Suites
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
                Our Wedding Packages
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-ink-500">
                Select a package below to pre-fill your wedding consultation
                inquiry.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-7 lg:gap-8 items-stretch">
            {PACKAGES.map((pkg, idx) => (
              <Reveal
                key={pkg.id}
                direction="up"
                delay={idx * 100}
                className="h-full"
              >
                <TiltCard
                  intensity={5}
                  className={cn(
                    "relative h-full flex flex-col rounded-3xl p-7 sm:p-8 transition-all duration-300",
                    pkg.featured
                      ? "bg-maroon-900 text-ivory-50 border-2 border-champagne-400 shadow-royal-lg"
                      : "bg-white text-ink-900 border-2 border-champagne-300/80 shadow-royal hover:border-marigold-400"
                  )}
                >
                  {pkg.featured && (
                    <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-marigold-400 to-champagne-400 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-maroon-950 shadow-sm">
                      <Sparkles className="h-3 w-3" />
                      <span>Most Popular</span>
                    </div>
                  )}

                  <div>
                    <span
                      className={cn(
                        "text-xs font-semibold uppercase tracking-[0.22em]",
                        pkg.featured
                          ? "text-marigold-300"
                          : "text-champagne-600"
                      )}
                    >
                      {pkg.subtitle}
                    </span>
                    <h4
                      className={cn(
                        "mt-1 font-serif text-3xl font-bold",
                        pkg.featured ? "text-ivory-50" : "text-maroon-900"
                      )}
                    >
                      {pkg.name} Package
                    </h4>
                    <p
                      className={cn(
                        "mt-2.5 text-sm leading-relaxed",
                        pkg.featured ? "text-ivory-200/90" : "text-ink-500"
                      )}
                    >
                      {pkg.tagline}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "my-6 h-px w-full",
                      pkg.featured ? "bg-champagne-400/35" : "bg-champagne-200"
                    )}
                  />

                  <ul className="space-y-3.5 mb-8 flex-1">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm">
                        <span
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                            pkg.featured
                              ? "bg-marigold-400/20 text-marigold-300"
                              : "bg-emerald-100 text-emerald-700"
                          )}
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                        <span
                          className={
                            pkg.featured ? "text-ivory-100" : "text-ink-700"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg.id)}
                    className={cn(
                      "group mt-auto w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-sm font-semibold tracking-wide transition-all duration-300",
                      pkg.featured
                        ? "bg-marigold-400 text-maroon-950 hover:bg-marigold-300 shadow-champagne"
                        : "bg-maroon-900 text-ivory-50 hover:bg-sindoor-700"
                    )}
                  >
                    <span>Get {pkg.name} Quote</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeddingPlanning;
