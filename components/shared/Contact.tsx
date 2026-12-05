"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  packageInterest: string;
  guestCount: string;
  eventDate: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  eventType: "",
  packageInterest: "",
  guestCount: "",
  eventDate: "",
  message: "",
};

const Contact = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handlePackageSelect = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const pkg = customEvent.detail;
      if (pkg) {
        setSubmitted(false);
        setForm((prev) => ({
          ...prev,
          eventType: "wedding",
          packageInterest: pkg,
          message:
            prev.message ||
            `Namaste! We would like to request a wedding consultation and quote for the ${pkg}.`,
        }));
      }
    };

    const handleFunctionSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{
        eventType: string;
        label: string;
      }>;
      const detail = customEvent.detail;
      if (detail) {
        setSubmitted(false);
        setForm((prev) => ({
          ...prev,
          eventType: detail.eventType,
          message: `Namaste! We are planning our ${detail.label} and would love to discuss floral decor, mandap styling, and catering options.`,
        }));
      }
    };

    window.addEventListener("mahima:select-package", handlePackageSelect);
    window.addEventListener("mahima:select-function", handleFunctionSelect);
    return () => {
      window.removeEventListener("mahima:select-package", handlePackageSelect);
      window.removeEventListener(
        "mahima:select-function",
        handleFunctionSelect
      );
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const whatsappText = encodeURIComponent(
    `Namaste Mahima Caterers! I am ${
      form.name || "inquiring about a wedding/event"
    }${form.eventDate ? ` on ${form.eventDate}` : ""}${
      form.packageInterest ? ` (${form.packageInterest})` : ""
    }. Please share consultation availability.`
  );

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 lg:py-28 bg-ivory-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Reserve Your Muhurat"
            devanagariAccent="संपर्क एवं परामर्श"
            scriptAccent="Begin Your Celebration"
            title="Wedding & Event Enquiry"
            subtitle="Share your wedding dates, functions, and estimated guests—our Jaipur planners will prepare a tailored catering & decor proposal."
          />
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Royal Maroon Concierge Card */}
          <Reveal direction="left" className="lg:col-span-5">
            <div className="relative h-full flex flex-col justify-between rounded-3xl bg-maroon-900 text-ivory-50 p-7 sm:p-9 border-2 border-champagne-400/60 shadow-royal-lg overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-marigold-400/15 blur-2xl"
              />

              <div className="relative z-10">
                <p className="font-script text-3xl text-marigold-300 mb-1">
                  Namaste &amp; Welcome
                </p>
                <h3 className="font-serif text-3xl font-bold text-ivory-50">
                  Jaipur Wedding Atelier
                </h3>
                <p className="mt-3 text-sm sm:text-base text-ivory-200/90 leading-relaxed">
                  Visit us for a private menu tasting and mandap design
                  consultation with our planning directors.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-maroon-800 border border-champagne-400/35 text-marigold-300">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-marigold-300">
                        Studio Address
                      </h4>
                      <p className="mt-1 text-sm text-ivory-100 leading-relaxed">
                        Shop No B57, Ambedkar Nagar, Imli Phatak, Tonk Phatak,
                        Jaipur, Rajasthan 302015
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-maroon-800 border border-champagne-400/35 text-marigold-300">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-marigold-300">
                        Direct Phone
                      </h4>
                      <a
                        href="tel:+919785267056"
                        className="mt-1 inline-block text-sm text-ivory-100 hover:text-marigold-300 transition-colors"
                      >
                        +91 97852 67056
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-maroon-800 border border-champagne-400/35 text-marigold-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-marigold-300">
                        Concierge Email
                      </h4>
                      <a
                        href="mailto:info@mahimacaterers.com"
                        className="mt-1 inline-block text-sm text-ivory-100 hover:text-marigold-300 transition-colors"
                      >
                        info@mahimacaterers.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-maroon-800 border border-champagne-400/35 text-marigold-300">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-marigold-300">
                        Hours
                      </h4>
                      <p className="mt-1 text-sm text-ivory-100">
                        Daily: 10:00 AM &ndash; 8:00 PM IST
                      </p>
                    </div>
                  </div>
                </div>

                {/* Direct WhatsApp Button */}
                <div className="mt-8">
                  <a
                    href={`https://wa.me/919785267056?text=${whatsappText}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white border border-emerald-200/30 shadow-sm hover:bg-emerald-600 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Instant WhatsApp Consultation</span>
                  </a>
                </div>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-champagne-400/30 flex items-center gap-3 text-xs text-marigold-200">
                <Sparkles className="h-4 w-4 shrink-0 text-marigold-300" />
                <span>
                  Custom menu tastings &amp; palace site visits by appointment.
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal direction="right" className="lg:col-span-7">
            <div className="h-full rounded-3xl border-2 border-champagne-300/80 bg-white p-7 sm:p-9 shadow-royal">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 mb-5">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <p className="font-script text-3xl text-rani-600 mb-1">
                    Dhanyavaad &amp; Warm Regards
                  </p>
                  <h3 className="font-serif text-3xl font-bold text-ink-900">
                    Your Wedding Enquiry Is Received
                  </h3>
                  <p className="mt-3 max-w-md text-sm sm:text-base text-ink-500 leading-relaxed">
                    Thank you,{" "}
                    <span className="font-semibold text-maroon-900">
                      {form.name || "valued guest"}
                    </span>
                    . Our wedding planning team will reach out within 24 hours
                    to schedule your consultation and tasting.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/919785267056?text=${whatsappText}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-600 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="rounded-full border border-champagne-400 bg-ivory-50 px-6 py-3 text-sm font-semibold text-maroon-900 hover:bg-marigold-50 transition-colors"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  id="contactForm"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Aarav & Ananya Sharma"
                        className="w-full rounded-xl border border-champagne-300 bg-ivory-50/70 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-marigold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marigold-300/60 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="family@example.com"
                        className="w-full rounded-xl border border-champagne-300 bg-ivory-50/70 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-marigold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marigold-300/60 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-champagne-300 bg-ivory-50/70 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-marigold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marigold-300/60 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-guests"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2"
                      >
                        Estimated Guests
                      </label>
                      <input
                        id="contact-guests"
                        name="guestCount"
                        type="text"
                        value={form.guestCount}
                        onChange={handleChange}
                        placeholder="e.g. 300 - 500"
                        className="w-full rounded-xl border border-champagne-300 bg-ivory-50/70 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-marigold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marigold-300/60 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-date"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="contact-date"
                        name="eventDate"
                        type="date"
                        value={form.eventDate}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-champagne-300 bg-ivory-50/70 px-4 py-3 text-sm text-ink-900 focus:border-marigold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marigold-300/60 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-event-type"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2"
                      >
                        Function / Event Type *
                      </label>
                      <select
                        id="contact-event-type"
                        name="eventType"
                        required
                        value={form.eventType}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-champagne-300 bg-ivory-50/70 px-4 py-3 text-sm text-ink-900 focus:border-marigold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marigold-300/60 transition-all"
                      >
                        <option value="">Select Function / Event</option>
                        <option value="wedding">
                          Complete Wedding (Shubh Vivah)
                        </option>
                        <option value="pre-wedding">
                          Roka / Haldi / Mehndi / Sangeet
                        </option>
                        <option value="reception">
                          Grand Reception &amp; Dinner
                        </option>
                        <option value="corporate">Corporate Gala</option>
                        <option value="other">
                          Anniversary / Family Celebration
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-package"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2"
                      >
                        Wedding Suite
                      </label>
                      <select
                        id="contact-package"
                        name="packageInterest"
                        value={form.packageInterest}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-champagne-300 bg-ivory-50/70 px-4 py-3 text-sm text-ink-900 focus:border-marigold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marigold-300/60 transition-all"
                      >
                        <option value="">Select Package (Optional)</option>
                        <option value="Silver Package">Silver Package</option>
                        <option value="Gold Package">Gold Package</option>
                        <option value="Platinum Package">
                          Platinum Package
                        </option>
                        <option value="Custom Bespoke">
                          Custom Royal Proposal
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 mb-2"
                    >
                      Share Your Celebration Details *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your venue in Jaipur or Rajasthan, functions (Haldi, Mehndi, Sangeet, Mandap), and culinary preferences..."
                      className="w-full rounded-xl border border-champagne-300 bg-ivory-50/70 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-marigold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marigold-300/60 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-maroon-900 px-8 py-4 text-sm font-semibold tracking-wide text-ivory-50 border border-champagne-400/60 shadow-royal transition-all duration-300 hover:bg-sindoor-700 hover:-translate-y-0.5 disabled:opacity-60"
                  >
                    <span>
                      {submitting
                        ? "Sending Your Enquiry..."
                        : "Request Wedding Proposal"}
                    </span>
                    <Send className="h-4 w-4 text-marigold-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
