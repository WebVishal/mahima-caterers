import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChefHat,
  Crown,
  Flower2,
  HeartHandshake,
} from "lucide-react";
import {
  AnimatedStat,
  Reveal,
  SectionHeading,
  TiltCard,
} from "@/components/ui/MotionPrimitives";

const HERITAGE_PILLARS = [
  {
    icon: Crown,
    title: "Shubh Vivah Specialists",
    description: "End-to-end choreography for multi-day Indian weddings.",
    tone: "bg-sindoor-500/10 text-sindoor-600 border-sindoor-500/20",
  },
  {
    icon: ChefHat,
    title: "Shahi Daawat Menus",
    description: "Authentic Marwari, Mughlai, Punjabi & global live kitchens.",
    tone: "bg-marigold-100 text-marigold-600 border-marigold-200",
  },
  {
    icon: Flower2,
    title: "Mandap & Floral Art",
    description: "Fresh marigold, mogra, rose torans & carved jharokhas.",
    tone: "bg-rani-100 text-rani-600 border-rani-200",
  },
  {
    icon: HeartHandshake,
    title: "Atithi Devo Bhava",
    description: "Gracious family-first service for every single guest.",
    tone: "bg-emerald-100 text-emerald-700 border-emerald-200",
  },
];

const SIGNATURE_PROMISES = [
  "Master Halwais, Maharaj Chefs & Regional Culinary Artisans",
  "Bespoke Pre-Wedding Menu Tastings & Pure Vegetarian / Jain Kitchens",
  "Hand-Strung Fresh Marigold, Rose & Jasmine Floral Installations",
];

const AboutUs = () => {
  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6 space-y-7">
            <Reveal direction="up">
              <SectionHeading
                align="left"
                eyebrow="Our Heritage"
                devanagariAccent="परंपरा और भव्यता"
                scriptAccent="Twenty-Five Years of Royal Hospitality"
                title="Crafting Indian Wedding Excellence Since 2000"
                subtitle="Rooted in Jaipur's royal hospitality traditions, Mahima Caterers brings over two decades of expertise in heirloom Indian wedding feasts, ornate mandap decor, and seamless celebration planning."
              />
            </Reveal>

            <Reveal direction="up" delay={100}>
              <div className="grid grid-cols-3 gap-4 rounded-2xl border-2 border-champagne-300/80 bg-white p-5 sm:p-6 shadow-sm">
                <AnimatedStat value={20} suffix="+" label="Years Heritage" />
                <div className="border-x border-champagne-200 px-2">
                  <AnimatedStat value={1000} suffix="+" label="Weddings & Events" />
                </div>
                <AnimatedStat value={50} suffix="+" label="Artisans & Chefs" />
              </div>
            </Reveal>

            <Reveal direction="up" delay={160}>
              <ul className="space-y-3.5">
                {SIGNATURE_PROMISES.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <span className="text-sm sm:text-base font-medium text-ink-700 leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-maroon-900 hover:text-sindoor-700 transition-colors"
              >
                <span>Read Our Full Jaipur Story</span>
                <ArrowRight className="h-4 w-4 text-marigold-600 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Layered Visual & 4 Pillars */}
          <div className="lg:col-span-6">
            <Reveal direction="scale" delay={120}>
              <div className="relative rounded-[2rem] border-2 border-champagne-300/90 bg-ivory-100/80 p-5 sm:p-7 shadow-royal">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl mb-6 border border-champagne-300">
                  <Image
                    src="/images/about-royal-feast.jpg"
                    alt="Traditional Rajasthani wedding banquet display with brass vessels, saffron sweets, and glowing diyas in Jaipur"
                    fill
                    sizes="(max-width: 1024px) 92vw, 540px"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-ivory-50">
                    <span className="font-script text-2xl text-marigold-300">
                      Jaipur Haveli Craft
                    </span>
                    <span className="rounded-full bg-maroon-900/80 border border-champagne-300/50 backdrop-blur-md px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-champagne-100">
                      Est. 2000
                    </span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {HERITAGE_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <TiltCard
                        key={pillar.title}
                        intensity={6}
                        className="h-full rounded-2xl border border-champagne-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md"
                      >
                        <div
                          className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.tone}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="font-serif text-lg font-bold text-ink-900">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-ink-500 leading-relaxed">
                          {pillar.description}
                        </p>
                      </TiltCard>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
