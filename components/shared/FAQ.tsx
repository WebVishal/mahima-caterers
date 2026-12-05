"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question:
      "How early should we book Mahima Caterers for our wedding dates?",
    answer:
      "For peak Indian wedding months (November to March and auspicious saaya dates), we recommend reserving 4 to 8 months in advance so we can lock in your preferred chefs, floral teams, and venue dates. We also accommodate intimate functions on shorter notice based on availability.",
  },
  {
    question:
      "Do you handle both wedding catering and complete mandap & venue decoration?",
    answer:
      "Yes. We offer seamless combined planning covering multi-cuisine catering, live food counters, traditional welcome torans, Haldi-Mehndi-Sangeet themes, mandap and stage decoration, lighting, and complete guest hospitality under one cohesive team.",
  },
  {
    question:
      "Can you prepare pure vegetarian, Jain, Marwari, and global fusion menus?",
    answer:
      "Absolutely. We operate dedicated pure-vegetarian and strict Jain kitchens (no onion/garlic) alongside royal Rajasthani, North Indian, South Indian, Mughlai, Continental, and Pan-Asian live counters tailored to your family traditions.",
  },
  {
    question:
      "Do you organize destination weddings at heritage palaces outside Jaipur?",
    answer:
      "Yes. While our studio and main kitchen are in Jaipur, our destination wedding team regularly orchestrates celebrations at heritage palaces, forts, and luxury resorts across Udaipur, Jodhpur, Pushkar, Ranthambore, and nearby cities.",
  },
  {
    question:
      "How do menu tasting sessions and decor moodboards work?",
    answer:
      "Once you share your event dates and guest count, we schedule a consultation at our Jaipur atelier to review floral swatches, mandap concepts, and lighting plans, followed by a curated culinary tasting with our head chefs.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative py-20 sm:py-24 lg:py-28 bg-ivory-100/80 border-y border-champagne-300/70"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Common Questions"
            devanagariAccent="सामान्य प्रश्न"
            scriptAccent="Planning with Clarity"
            title="Frequently Asked Questions"
            subtitle="Everything families commonly ask before beginning their wedding journey with us."
          />
        </Reveal>

        <div className="mt-12 space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={item.question} direction="up" delay={idx * 60}>
                <div
                  className={cn(
                    "rounded-2xl border transition-all duration-300 bg-white",
                    isOpen
                      ? "border-marigold-400 shadow-royal"
                      : "border-champagne-300/80 hover:border-champagne-400"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-serif text-lg sm:text-xl font-bold text-maroon-900">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-sindoor-600 transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm sm:text-base text-ink-600 leading-relaxed border-t border-champagne-200/70 pt-4">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
