"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import {
  Reveal,
  SectionHeading,
  TiltCard,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const TESTIMONIALS = [
  {
    initial: "A",
    name: "Amit Shah",
    event: "Jaipur Wedding & Mandap",
    quote:
      "Exceptional service! The Rajasthani feast was unforgettable and the marigold mandap decoration was exactly what our family dreamed of.",
    accent: "bg-sindoor-500/10 text-sindoor-700 border-sindoor-500/20",
  },
  {
    initial: "P",
    name: "Priya Patel",
    event: "Heritage Corporate Gala",
    quote:
      "A remarkably poised team, authentic flavors, and gracious hospitality. They made our executive heritage gala truly memorable.",
    accent: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  {
    initial: "R",
    name: "Rahul Verma",
    event: "Grand Wedding Reception",
    quote:
      "The attention to detail in both the Shahi dinner and Mughal stage decoration was impressive. Every guest praised the arrangements.",
    accent: "bg-marigold-100 text-marigold-600 border-marigold-200",
  },
  {
    initial: "N",
    name: "Neha & Kabir Singhania",
    event: "Three-Day Palace Vivah",
    quote:
      "From our sunlit marigold Haldi to the grand Sangeet and pheras, Mahima Caterers orchestrated every ritual with warmth and perfection.",
    accent: "bg-rani-100 text-rani-600 border-rani-200",
  },
];

const TEAM_MEMBERS = [
  {
    initial: "V",
    name: "Vicky Atal",
    role: "Culinary Director & Head",
    bio: "Brings over two decades of culinary mastery, crafting heirloom Indian menus and live wedding counters that delight every guest.",
    ring: "bg-sindoor-500/10 text-sindoor-700 border-sindoor-500/30",
  },
  {
    initial: "A",
    name: "Abhishek",
    role: "Senior Event Planner",
    bio: "Ensures every wedding function—from Baraat welcome to Vidaai—unfolds seamlessly with meticulous attention to ritual detail.",
    ring: "bg-marigold-100 text-marigold-600 border-marigold-300",
  },
  // {
  //   initial: "R",
  //   name: "Rohit Sharma",
  //   role: "Lead Mandap & Floral Decorator",
  //   bio: "Transforms heritage courtyards and banquet halls into luminous floral mandaps and royal stages aligned with your vision.",
  //   ring: "bg-emerald-100 text-emerald-800 border-emerald-300",
  // },
  // {
  //   initial: "M",
  //   name: "Maya Kapoor",
  //   role: "Client Relations Director",
  //   bio: "Dedicated to heartfelt Atithi Devo Bhava hospitality, guiding families smoothly through tastings, budgets, and timelines.",
  //   ring: "bg-rani-100 text-rani-600 border-rani-300",
  // },
];

const TestimonialsAndTeam = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const visibleDesktopCards = [0, 1, 2].map(
    (offset) => TESTIMONIALS[(activeIndex + offset) % TESTIMONIALS.length]
  );

  return (
    <section id="testimonials" className="relative py-20 sm:py-24 lg:py-28 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Blessings & Reviews"
            devanagariAccent="आशीर्वाद एवं अनुभव"
            scriptAccent="Loved by Families Across India"
            title="What Our Clients Say"
            subtitle="Reflections from couples and families who trusted us with their most sacred celebrations."
          />
        </Reveal>

        {/* Testimonials Carousel */}
        <div className="mt-14 relative">
          {/* Mobile / Tablet Single Card */}
          <div className="lg:hidden">
            <TiltCard
              intensity={4}
              className="rounded-3xl border-2 border-champagne-300/80 bg-white p-7 sm:p-8 shadow-royal"
            >
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3.5">
                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border font-serif text-xl font-bold",
                      TESTIMONIALS[activeIndex].accent
                    )}
                  >
                    {TESTIMONIALS[activeIndex].initial}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-ink-900">
                      {TESTIMONIALS[activeIndex].name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-champagne-600">
                      {TESTIMONIALS[activeIndex].event}
                    </p>
                  </div>
                </div>
                <Quote className="h-7 w-7 text-marigold-300 shrink-0" />
              </div>

              <div className="flex items-center gap-1 text-marigold-500 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>

              <p className="text-base text-ink-700 leading-relaxed italic">
                &ldquo;{TESTIMONIALS[activeIndex].quote}&rdquo;
              </p>
            </TiltCard>
          </div>

          {/* Desktop 3-Column Carousel */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-7 items-stretch">
            {visibleDesktopCards.map((item) => (
              <TiltCard
                key={item.name}
                intensity={4}
                className="h-full flex flex-col rounded-3xl border-2 border-champagne-300/80 bg-white p-8 shadow-royal transition-all duration-300 hover:shadow-royal-lg"
              >
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border font-serif text-xl font-bold",
                        item.accent
                      )}
                    >
                      {item.initial}
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-ink-900">
                        {item.name}
                      </h3>
                      <p className="text-xs font-semibold uppercase tracking-wider text-champagne-600">
                        {item.event}
                      </p>
                    </div>
                  </div>
                  <Quote className="h-7 w-7 text-marigold-300 shrink-0" />
                </div>

                <div className="flex items-center gap-1 text-marigold-500 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-ink-700 leading-relaxed italic flex-1">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </TiltCard>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400 bg-white text-maroon-900 shadow-sm hover:bg-maroon-900 hover:text-ivory-50 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show testimonial ${idx + 1}`}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300",
                    activeIndex === idx
                      ? "w-8 bg-maroon-900"
                      : "w-2.5 bg-champagne-300 hover:bg-marigold-400"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400 bg-white text-maroon-900 shadow-sm hover:bg-maroon-900 hover:text-ivory-50 transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Team Section */}
        <div id="team" className="mt-24 pt-20 border-t border-champagne-300/70">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Our Leadership"
              devanagariAccent="हमारी विशेषज्ञ टीम"
              scriptAccent="Artisans of Celebration"
              title="Meet Our Expert Team"
              subtitle="Dedicated culinary directors, wedding planners, and mandap designers behind every joyful celebration."
            />
          </Reveal>

          <div
            className={cn(
              "mt-14 grid gap-7 items-stretch",
              TEAM_MEMBERS.length <= 2
                ? "grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            )}
          >
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal
                key={member.name}
                direction="up"
                delay={idx * 80}
                className="h-full"
              >
                <TiltCard
                  intensity={5}
                  className="h-full flex flex-col rounded-3xl border border-champagne-300/80 bg-white p-7 text-center shadow-royal transition-shadow duration-300 hover:shadow-royal-lg"
                >
                  <div
                    className={cn(
                      "mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 font-serif text-3xl font-bold shadow-sm",
                      member.ring
                    )}
                  >
                    {member.initial}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-ink-900">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-sindoor-600">
                    {member.role}
                  </p>
                  <div className="my-4 h-px w-12 mx-auto bg-champagne-300" />
                  <p className="text-sm text-ink-500 leading-relaxed flex-1">
                    {member.bio}
                  </p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsAndTeam;
