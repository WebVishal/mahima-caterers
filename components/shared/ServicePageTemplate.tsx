import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Sparkles } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildFAQSchema,
  buildLocalBusinessSchema,
  buildServiceSchema,
  buildWebPageSchema,
} from "@/lib/seo";
import type { WeddingServicePageData } from "@/lib/wedding-pages";
import { DiyaDivider, KalashIcon } from "@/components/ui/IndianMotifs";

export function ServicePageTemplate({
  data,
}: {
  data: WeddingServicePageData;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-ink-900">
      <JsonLd
        data={[
          buildWebPageSchema({
            name: data.seoTitle,
            description: data.seoDescription,
            path: data.slug,
            image: data.heroImage,
          }),
          buildServiceSchema({
            name: data.h1,
            description: data.seoDescription,
            path: data.slug,
            image: data.heroImage,
            serviceType: data.serviceType,
          }),
          buildLocalBusinessSchema(),
          buildFAQSchema(data.faqs),
        ]}
      />

      <Header />

      <main className="flex-1 pt-24 sm:pt-28">
        {/* Hero Banner */}
        <section className="royal-ivory-canvas py-12 sm:py-16 border-b border-champagne-300/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: data.breadcrumbLabel, path: data.slug },
              ]}
            />

            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-champagne-400/70 bg-white/90 px-4 py-1.5 shadow-sm">
                  <KalashIcon className="h-4 w-4 text-sindoor-600" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon-900">
                    {data.eyebrow}
                  </span>
                  <span className="font-devanagari text-xs font-semibold text-sindoor-600">
                    &bull; {data.devanagari}
                  </span>
                </div>

                <p className="font-script text-3xl text-rani-600 leading-none">
                  {data.scriptAccent}
                </p>

                <h1 className="font-serif text-4xl sm:text-5xl font-bold text-maroon-900 leading-[1.1]">
                  {data.h1}
                </h1>

                <DiyaDivider className="justify-start" />

                <p className="text-base sm:text-lg text-ink-600 leading-relaxed">
                  {data.heroSummary}
                </p>

                <div className="pt-2 flex flex-wrap gap-3.5">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-maroon-900 px-7 py-3.5 text-sm font-semibold text-ivory-50 border border-champagne-400/60 shadow-royal hover:bg-sindoor-700 transition-colors"
                  >
                    <Sparkles className="h-4 w-4 text-marigold-300" />
                    <span>Request Proposal</span>
                    <ArrowRight className="h-4 w-4 text-marigold-300 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <a
                    href="https://wa.me/919785267056"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-700/30 bg-emerald-50 px-6 py-3.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Concierge</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl border-2 border-champagne-400 bg-white p-2.5 shadow-royal-lg">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                    <Image
                      src={data.heroImage}
                      alt={data.heroImageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 560px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Service Sections */}
        <section className="py-16 sm:py-20 bg-ivory-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-10">
                {data.sections.map((sec) => (
                  <article
                    key={sec.heading}
                    className="rounded-3xl border border-champagne-300/80 bg-white p-7 sm:p-8 shadow-sm"
                  >
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-maroon-900 mb-3">
                      {sec.heading}
                    </h2>
                    <p className="text-sm sm:text-base text-ink-600 leading-relaxed mb-5">
                      {sec.body}
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-champagne-200">
                      {sec.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-ink-700"
                        >
                          <Check className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              {/* Right Highlights + Secondary Photo */}
              <aside className="lg:col-span-5 space-y-6">
                <div className="rounded-3xl border-2 border-champagne-300 bg-white p-3 shadow-royal">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                    <Image
                      src={data.secondaryImage}
                      alt={data.secondaryImageAlt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 440px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="rounded-3xl border border-champagne-300 bg-ivory-100/90 p-7">
                  <h2 className="font-serif text-2xl font-bold text-maroon-900 mb-4">
                    {data.highlightsTitle}
                  </h2>
                  <div className="space-y-4">
                    {data.highlights.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-champagne-200 bg-white p-4"
                      >
                        <h3 className="font-serif text-lg font-bold text-ink-900">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-ink-600 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Service FAQs */}
        <section className="py-16 bg-ivory-100/80 border-y border-champagne-300/70">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-maroon-900 text-center mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {data.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-champagne-300 bg-white p-6 shadow-sm"
                >
                  <h3 className="font-serif text-xl font-bold text-ink-900 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Links to Related Services */}
        <section className="py-16 bg-ivory-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-maroon-900 mb-6">
              Explore Related Wedding Services
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {data.relatedLinks.map((rel) => (
                <Link
                  key={rel.href}
                  href={rel.href}
                  className="group rounded-2xl border border-champagne-300 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-marigold-400 hover:shadow-royal"
                >
                  <h3 className="font-serif text-xl font-bold text-maroon-900 flex items-center justify-between">
                    <span>{rel.label}</span>
                    <ArrowRight className="h-4 w-4 text-marigold-600 transition-transform group-hover:translate-x-1" />
                  </h3>
                  <p className="mt-2 text-sm text-ink-600">{rel.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
