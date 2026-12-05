"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, Flower2, Sparkles } from "lucide-react";
import {
  Reveal,
  SectionHeading,
  TiltCard,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

type FunctionGroupKey = "pre-wedding" | "wedding-day" | "post-wedding";

interface FunctionStage {
  key: FunctionGroupKey;
  tabLabel: string;
  devanagari: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  ceremonies: { name: string; detail: string; accent: string }[];
  inquiryValue: string;
}

const FUNCTION_GROUPS: FunctionStage[] = [
  {
    key: "pre-wedding",
    tabLabel: "Pre-Wedding Functions",
    devanagari: "सगाई • हल्दी • मेहंदी • संगीत",
    title: "Colorful Rituals & Musical Evenings",
    subtitle:
      "Vibrant marigold courtyards, rani-pink Mehndi lounges, glamorous Sangeet stages, and refined Roka & Engagement soirées.",
    image: "/images/function-mehndi-decor.jpg",
    imageAlt:
      "Vibrant Indian Mehndi lounge with rani pink, marigold, and emerald drapes",
    secondaryImage: "/images/function-sangeet-stage.jpg",
    secondaryAlt:
      "Grand Indian Sangeet night stage with Mughal arches and chandeliers",
    inquiryValue: "pre-wedding",
    ceremonies: [
      {
        name: "Roka Ceremony",
        detail: "Intimate family welcome, mithai platters & floral backdrop",
        accent: "bg-peach-100 text-sindoor-700",
      },
      {
        name: "Engagement (Sagai)",
        detail: "Ring-ceremony stage styling, chandeliers & gourmet buffet",
        accent: "bg-champagne-100 text-champagne-600",
      },
      {
        name: "Mehndi Ceremony",
        detail: "Rani-pink & emerald diwan seating, gota patti & chaat stalls",
        accent: "bg-emerald-100 text-emerald-800",
      },
      {
        name: "Haldi Ceremony",
        detail: "Cascading yellow marigold curtains, brass urlis & sunlit decor",
        accent: "bg-marigold-100 text-marigold-600",
      },
      {
        name: "Sangeet Night",
        detail: "Mughal-arched dance stage, concert lighting & live counters",
        accent: "bg-rani-100 text-rani-600",
      },
      {
        name: "Cocktail Party & Bridal Shower",
        detail: "Artisanal mocktail bars, grazing tables & floral photo booths",
        accent: "bg-marigold-50 text-maroon-800",
      },
    ],
  },
  {
    key: "wedding-day",
    tabLabel: "Wedding Day Rituals",
    devanagari: "शुभ विवाह • बारात • मंडप",
    title: "Sacred Mandaps & Royal Baraat Welcome",
    subtitle:
      "From grand toran entrances and phoolon ki chadar bridal entries to auspicious mandap pheras and varmala ceremonies.",
    image: "/images/hero-royal-mandap.jpg",
    imageAlt:
      "Royal Rajasthani palace wedding mandap adorned with red roses and marigolds",
    secondaryImage: "/images/gallery-bridal-entry.jpg",
    secondaryAlt:
      "Indian bride walking under phoolon ki chadar floral canopy",
    inquiryValue: "wedding",
    ceremonies: [
      {
        name: "Wedding Entrance & Toran",
        detail: "Marigold & mogra jasmine archways, brass diyas & floral rangoli",
        accent: "bg-marigold-100 text-marigold-600",
      },
      {
        name: "Baraat Decoration & Welcome",
        detail: "Royal welcome umbrellas, cold pyros & traditional dhol setup",
        accent: "bg-sindoor-500/10 text-sindoor-700",
      },
      {
        name: "Varmala Ceremony",
        detail: "Elevated floral varmala stage & dramatic petal shower lighting",
        accent: "bg-rani-100 text-rani-600",
      },
      {
        name: "Mandap Decoration",
        detail: "Four-pillar carved sandstone or floral mandap with sacred havan",
        accent: "bg-champagne-100 text-champagne-600",
      },
      {
        name: "Bridal & Groom Entry",
        detail: "Handcrafted phoolon ki chadar, rose-petal aisle & royal canopy",
        accent: "bg-peach-100 text-sindoor-700",
      },
      {
        name: "Wedding Stage & Photo Setup",
        detail: "Bespoke portrait backdrops & curated guest seating zones",
        accent: "bg-emerald-100 text-emerald-800",
      },
    ],
  },
  {
    key: "post-wedding",
    tabLabel: "Post-Wedding & Reception",
    devanagari: "आशीर्वाद • विदाई • प्रीतिभोज",
    title: "Grand Receptions & Heartfelt Farewells",
    subtitle:
      "Opulent reception stages, candlelit royal wedding dinners, and poised coordination for emotional Vidaai moments.",
    image: "/images/decor-reception-stage.jpg",
    imageAlt:
      "Luxury Mughal-inspired Indian wedding reception stage with crystal chandeliers",
    secondaryImage: "/images/about-royal-feast.jpg",
    secondaryAlt:
      "Opulent royal Indian wedding dinner buffet with brass vessels",
    inquiryValue: "reception",
    ceremonies: [
      {
        name: "Grand Wedding Reception",
        detail: "Regal jharokha backdrop, crystal chandeliers & velvet seating",
        accent: "bg-champagne-100 text-champagne-600",
      },
      {
        name: "Royal Wedding Dinner (Pritibhoj)",
        detail: "Multi-course silver service, live mithai & heritage delicacies",
        accent: "bg-marigold-100 text-marigold-600",
      },
      {
        name: "Reception Stage Decoration",
        detail: "Lush blush, ivory & crimson rose floral walls with gold accents",
        accent: "bg-rani-100 text-rani-600",
      },
      {
        name: "Vidaai Coordination",
        detail: "Flower-petal car styling, auspicious farewell arrangements & gifts",
        accent: "bg-emerald-100 text-emerald-800",
      },
    ],
  },
];

const WeddingFunctions = () => {
  const [activeTab, setActiveTab] = useState<FunctionGroupKey>("pre-wedding");
  const currentGroup =
    FUNCTION_GROUPS.find((g) => g.key === activeTab) ?? FUNCTION_GROUPS[0];

  const handlePlanFunction = (eventTypeValue: string, label: string) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("mahima:select-function", {
          detail: { eventType: eventTypeValue, label },
        })
      );
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="functions"
      className="relative py-20 sm:py-24 lg:py-28 bg-ivory-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Sacred Ceremonies"
            devanagariAccent="विवाह के मंगल उत्सव"
            scriptAccent="Every Ritual, Thoughtfully Styled"
            title="Indian Wedding Functions We Craft"
            subtitle="From the joyful turmeric hues of Haldi to the candlelit grandeur of your Reception, explore how we design every celebration."
          />
        </Reveal>

        {/* Function Category Tabs */}
        <Reveal direction="up" delay={90}>
          <div
            role="tablist"
            aria-label="Indian wedding function categories"
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            {FUNCTION_GROUPS.map((group) => {
              const isSelected = group.key === activeTab;
              return (
                <button
                  key={group.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(group.key)}
                  className={cn(
                    "rounded-full px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300",
                    isSelected
                      ? "bg-maroon-900 text-ivory-50 border border-champagne-400 shadow-royal"
                      : "bg-white text-ink-700 border border-champagne-300 hover:border-marigold-400 hover:bg-marigold-50/70"
                  )}
                >
                  {group.tabLabel}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Function Stage Content */}
        <div className="mt-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Visual Showcase */}
          <div className="lg:col-span-6">
            <TiltCard
              intensity={4}
              className="relative rounded-3xl border-2 border-champagne-300 bg-white p-3 shadow-royal-lg"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <Image
                  src={currentGroup.image}
                  alt={currentGroup.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 560px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-ivory-50">
                  <div>
                    <p className="font-devanagari text-xs text-marigold-300 font-semibold">
                      {currentGroup.devanagari}
                    </p>
                    <p className="font-serif text-xl sm:text-2xl font-bold">
                      {currentGroup.tabLabel}
                    </p>
                  </div>
                </div>
              </div>

              {/* Secondary Mini Preview */}
              <div className="mt-3 grid grid-cols-12 gap-3 items-center rounded-2xl bg-ivory-100/80 p-3 border border-champagne-200">
                <div className="col-span-4 relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={currentGroup.secondaryImage}
                    alt={currentGroup.secondaryAlt}
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-8 pr-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sindoor-600 flex items-center gap-1.5">
                    <Flower2 className="h-3.5 w-3.5" />
                    <span>Complete Styling &amp; Catering</span>
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-ink-700 leading-snug">
                    {currentGroup.subtitle}
                  </p>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right Ceremony Cards */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="font-devanagari text-sm font-semibold text-sindoor-600">
                {currentGroup.devanagari}
              </p>
              <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-ink-900">
                {currentGroup.title}
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {currentGroup.ceremonies.map((ceremony) => (
                <div
                  key={ceremony.name}
                  className="rounded-2xl border border-champagne-200 bg-white p-4 sm:p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne-400 hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                        ceremony.accent
                      )}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <div>
                      <h4 className="font-serif text-lg font-bold text-maroon-900 leading-snug">
                        {ceremony.name}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-ink-500 leading-relaxed">
                        {ceremony.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  handlePlanFunction(
                    currentGroup.inquiryValue,
                    currentGroup.tabLabel
                  )
                }
                className="group inline-flex items-center gap-2.5 rounded-full bg-maroon-900 px-7 py-3.5 text-sm font-semibold text-ivory-50 border border-champagne-400/60 shadow-royal transition-all duration-300 hover:bg-sindoor-700 hover:-translate-y-0.5"
              >
                <Sparkles className="h-4 w-4 text-marigold-300" />
                <span>Plan {currentGroup.tabLabel}</span>
                <ArrowRight className="h-4 w-4 text-marigold-300 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeddingFunctions;
