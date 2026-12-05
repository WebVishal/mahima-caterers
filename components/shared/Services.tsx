import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  Compass,
  Flower2,
  LampCeiling,
  PartyPopper,
  Sparkles,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import {
  Reveal,
  SectionHeading,
  TiltCard,
} from "@/components/ui/MotionPrimitives";

const CORE_SERVICES = [
  {
    title: "Royal Wedding Catering",
    badge: "Shahi Daawat",
    badgeTone: "bg-marigold-100 text-maroon-900 border-marigold-300",
    icon: UtensilsCrossed,
    href: "/wedding-planner-jaipur",
    ctaLabel: "Explore Wedding Planning",
    image: "/images/service-wedding-catering.jpg",
    imageAlt:
      "Indian wedding live catering counter with brass lagan pots and fresh marigold garlands in Jaipur",
    description:
      "Authentic Rajasthani, North Indian, Jain, and global culinary spreads served with traditional warmth and live theatrical counters.",
    features: [
      "Multi-cuisine & regional Maharaj spreads",
      "Live chaat, mithai & tandoor stations",
      "Uniformed hospitality & silver service",
    ],
  },
  {
    title: "Corporate & Heritage Galas",
    badge: "Executive Hospitality",
    badgeTone: "bg-emerald-100 text-emerald-800 border-emerald-200",
    icon: Briefcase,
    href: "/destination-weddings",
    ctaLabel: "Explore Palace Venues",
    image: "/images/service-corporate-gala.jpg",
    imageAlt:
      "Indian heritage palace ballroom arranged for a formal corporate gala dinner in Rajasthan",
    description:
      "Poised catering and refined venue styling for leadership summits, cultural banquets, and formal institutional dinners.",
    features: [
      "Curated breakfast & royal lunch menus",
      "Artisanal high-tea & coffee lounges",
      "Customized dietary & VIP table service",
    ],
  },
  {
    title: "Haldi, Mehndi & Celebrations",
    badge: "Utsav & Rituals",
    badgeTone: "bg-rani-100 text-rani-600 border-rani-200",
    icon: PartyPopper,
    href: "/haldi-decoration",
    ctaLabel: "Explore Haldi & Ritual Decor",
    image: "/images/service-haldi-celebration.jpg",
    imageAlt:
      "Vibrant Indian Haldi ceremony courtyard with yellow marigold curtains and brass urlis",
    description:
      "Colorful catering and floral decor for Haldi mornings, Mehndi brunches, anniversaries, milestone birthdays, and family pujas.",
    features: [
      "Theme-coordinated ritual menus",
      "Festive mithai & floral display counters",
      "Warm traditional guest welcome",
    ],
  },
];

const PLANNING_CAPABILITIES = [
  {
    label: "Complete Wedding Planning",
    href: "/wedding-planner-jaipur",
    icon: Sparkles,
  },
  {
    label: "Wedding Theme Design",
    href: "/wedding-decoration",
    icon: Flower2,
  },
  {
    label: "Floral & Mandap Decoration",
    href: "/mandap-decoration",
    icon: Flower2,
  },
  {
    label: "Haldi Ceremony Decoration",
    href: "/haldi-decoration",
    icon: Sparkles,
  },
  {
    label: "Mehndi Ceremony Styling",
    href: "/mehndi-decoration",
    icon: Compass,
  },
  {
    label: "Sangeet Stage & Lighting",
    href: "/sangeet-decoration",
    icon: LampCeiling,
  },
  {
    label: "Royal Wedding Catering",
    href: "/wedding-planner-jaipur",
    icon: UtensilsCrossed,
  },
  {
    label: "Guest Hospitality",
    href: "/about",
    icon: Users,
  },
  {
    label: "Traditional Welcome & Torans",
    href: "/wedding-decoration",
    icon: Sparkles,
  },
  {
    label: "Destination Weddings Rajasthan",
    href: "/destination-weddings",
    icon: Compass,
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative py-20 sm:py-24 lg:py-28 bg-ivory-100/85 border-y border-champagne-300/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Our Services"
            devanagariAccent="आतिथ्य एवं सज्जा"
            scriptAccent="Crafted with Reverence & Flair"
            title="Indian Wedding Planning, Catering & Design"
            subtitle="From auspicious traditional welcomes and live culinary stations to grand palace transformations, every detail is handled under one trusted roof."
          />
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {CORE_SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal
                key={service.title}
                direction="up"
                delay={index * 90}
                className="h-full"
              >
                <TiltCard
                  intensity={5}
                  className="group h-full flex flex-col rounded-3xl border-2 border-champagne-300/80 bg-white overflow-hidden shadow-royal transition-shadow duration-300 hover:shadow-royal-lg"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 380px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/60 via-maroon-950/10 to-transparent" />
                    <span
                      className={`absolute top-4 left-4 inline-flex items-center rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] backdrop-blur-sm ${service.badgeTone}`}
                    >
                      {service.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-champagne-100 text-maroon-900 border border-champagne-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-ink-900">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-ink-500 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="mt-auto space-y-2.5 pt-4 border-t border-champagne-200 mb-5">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 text-sm text-ink-700"
                        >
                          <Check className="h-4 w-4 shrink-0 text-emerald-700" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sindoor-600 hover:text-maroon-900 transition-colors"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal direction="up" delay={130}>
          <div className="mt-14 rounded-3xl border border-champagne-300/80 bg-white/95 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-champagne-200">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sindoor-600">
                  End-to-End Atelier Capabilities
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-maroon-900">
                  Wedding Design, Planning &amp; Hospitality Services
                </h3>
              </div>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-maroon-900 px-6 py-3 text-xs sm:text-sm font-semibold text-ivory-50 border border-champagne-400/50 hover:bg-sindoor-700 transition-colors self-start md:self-auto"
              >
                <span>Request Custom Proposal</span>
                <ArrowRight className="h-4 w-4 text-marigold-300 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {PLANNING_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <Link
                    key={cap.label}
                    href={cap.href}
                    className="flex items-center gap-2.5 rounded-xl border border-champagne-200/80 bg-ivory-50/70 px-3.5 py-3 text-xs sm:text-sm font-medium text-ink-700 transition-colors hover:border-marigold-400 hover:bg-marigold-50/60 hover:text-maroon-900"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-sindoor-600" />
                    <span>{cap.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
