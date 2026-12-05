"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";
import { HOMEPAGE_FAQS } from "@/lib/wedding-data";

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
          {HOMEPAGE_FAQS.map((item, idx) => {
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
