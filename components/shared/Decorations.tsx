import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  Reveal,
  SectionHeading,
  TiltCard,
} from "@/components/ui/MotionPrimitives";

const DECOR_COLLECTIONS = [
  {
    title: "Traditional Mandap & Torans",
    tag: "Rajasthani Heritage",
    href: "/mandap-decoration",
    cta: "Explore Mandap Decor",
    tagTone: "bg-marigold-100/95 text-maroon-900 border-marigold-300",
    image: "/images/decor-royal-entrance.jpg",
    imageAlt:
      "Indian wedding entrance gate adorned with marigold and mogra torans, brass diyas, and floral rangoli in Jaipur",
    description:
      "Auspicious wedding welcome arches, marigold & mogra garlands, carved wooden pillars, brass diyas, and petal rangolis.",
    items: [
      "Marigold & jasmine floral torans",
      "Carved Rajasthani jharokha arches",
      "Traditional brass diyas & floral rangoli",
    ],
  },
  {
    title: "Mughal & Modern Reception Stages",
    tag: "Royal Luxury",
    href: "/wedding-decoration",
    cta: "Explore Wedding Decoration",
    tagTone: "bg-rani-100/95 text-rani-600 border-rani-200",
    image: "/images/decor-reception-stage.jpg",
    imageAlt:
      "Luxury Mughal-inspired Indian wedding reception stage with floral wall and chandeliers",
    description:
      "Architectural reception backdrops blending antique gold jharokhas, crystal chandeliers, and cascading rose floral walls.",
    items: [
      "Custom velvet & gold stage lounges",
      "Crystal chandeliers & warm uplighting",
      "Lush rose, orchid & hydrangea walls",
    ],
  },
  {
    title: "Haldi, Mehndi & Sangeet Worlds",
    tag: "Theme Based",
    href: "/sangeet-decoration",
    cta: "Explore Sangeet & Mehndi",
    tagTone: "bg-emerald-100/95 text-emerald-800 border-emerald-200",
    image: "/images/function-sangeet-stage.jpg",
    imageAlt:
      "Grand Indian Sangeet night stage with Mughal arches, golden spotlights, and dance floor",
    description:
      "Expressive color stories for every function—from bright turmeric-yellow Haldi canopies to glamorous Sangeet dance stages.",
    items: [
      "Colorful drapes, bolsters & kaleere props",
      "Concert-grade Sangeet lighting & sound",
      "Interactive photo booths & seating pods",
    ],
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation",
    description:
      "Personal meeting with your family to understand rituals, guest count, and vision.",
    tint: "bg-marigold-100 text-maroon-900 border-marigold-300",
  },
  {
    step: "02",
    title: "Theme & Floral Design",
    description:
      "Creating custom mandap sketches, color stories, and floral moodboards.",
    tint: "bg-rani-100 text-rani-600 border-rani-200",
  },
  {
    step: "03",
    title: "Detailed Planning",
    description:
      "Coordinating fresh flower sourcing, lighting rigs, and banquet floorplans.",
    tint: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  {
    step: "04",
    title: "Mandap & Venue Setup",
    description:
      "Artisanal on-site installation completed well before your auspicious muhurat.",
    tint: "bg-champagne-100 text-champagne-600 border-champagne-300",
  },
];

const Decorations = () => {
  return (
    <section
      id="decorations"
      className="relative py-20 sm:py-24 lg:py-28 bg-ivory-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Mandap & Event Decorations"
            devanagariAccent="पुष्प एवं मंडप सज्जा"
            scriptAccent="Artistry in Marigold, Rose & Gold"
            title="Transform Your Wedding Venue"
            subtitle="From fragrant mogra torans at the baraat welcome to dramatic Mughal reception stages, we dress every space with Indian cultural soul."
          />
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {DECOR_COLLECTIONS.map((style, idx) => (
            <Reveal
              key={style.title}
              direction="up"
              delay={idx * 90}
              className="h-full"
            >
              <TiltCard
                intensity={5}
                className="group h-full flex flex-col rounded-3xl border-2 border-champagne-300/80 bg-white overflow-hidden shadow-royal transition-shadow duration-300 hover:shadow-royal-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={style.image}
                    alt={style.imageAlt}
                    fill
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 380px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/60 via-transparent to-transparent" />
                  <span
                    className={`absolute top-4 left-4 rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] shadow-sm backdrop-blur-sm ${style.tagTone}`}
                  >
                    {style.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-serif text-2xl font-bold text-ink-900 mb-2.5">
                    {style.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-500 leading-relaxed mb-6">
                    {style.description}
                  </p>

                  <ul className="mt-auto space-y-2.5 pt-4 border-t border-champagne-200 mb-5">
                    {style.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-ink-700"
                      >
                        <Check className="h-4 w-4 shrink-0 text-sindoor-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={style.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sindoor-600 hover:text-maroon-900 transition-colors"
                  >
                    <span>{style.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 sm:mt-24">
          <Reveal direction="up">
            <div className="text-center max-w-xl mx-auto mb-12">
              <p className="font-script text-3xl text-rani-600 mb-1">
                From Moodboard to Muhurat
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
                Our Decoration Process
              </h3>
            </div>
          </Reveal>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-marigold-300 via-champagne-500 to-marigold-300"
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {PROCESS_STEPS.map((item, idx) => (
                <Reveal key={item.step} direction="up" delay={idx * 80}>
                  <div className="relative h-full rounded-3xl border border-champagne-300/80 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                    <div
                      className={`relative z-10 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 shadow-sm font-serif text-xl font-bold ${item.tint}`}
                    >
                      {item.step}
                    </div>
                    <h4 className="font-serif text-xl font-bold text-ink-900 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-ink-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal direction="up" delay={150}>
          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-maroon-900 px-8 py-4 text-sm font-semibold tracking-wide text-ivory-50 border border-champagne-400/60 shadow-royal transition-all duration-300 hover:bg-sindoor-700 hover:-translate-y-0.5"
            >
              <span>Discuss Your Mandap &amp; Decor</span>
              <ArrowRight className="h-4 w-4 text-marigold-300 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Decorations;
