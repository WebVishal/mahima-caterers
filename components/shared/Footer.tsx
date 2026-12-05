"use client";

import React, { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { ToranGarland } from "@/components/ui/IndianMotifs";

type PolicyType = "privacy" | "terms" | null;

const Footer = () => {
  const [policyModal, setPolicyModal] = useState<PolicyType>(null);

  return (
    <footer
      id="footer"
      className="relative bg-maroon-950 text-ivory-100 border-t-2 border-champagne-400/60"
    >
      <ToranGarland className="opacity-85" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div>
              <p className="font-script text-3xl text-marigold-300 leading-none">
                Mahima Caterers
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory-200/80">
                <span className="font-devanagari text-xs text-marigold-300">
                  महिमा कैटरर्स
                </span>
                <span>&bull; Jaipur Est. 2000</span>
              </p>
            </div>
            <p className="text-sm text-ivory-200/80 leading-relaxed">
              Crafting unforgettable Indian weddings with royal Rajasthani
              hospitality, floral mandap artistry, and authentic Shahi cuisine.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Mahima Caterers on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne-400/40 bg-maroon-900 text-marigold-200 hover:bg-marigold-400 hover:text-maroon-950 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Mahima Caterers on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne-400/40 bg-maroon-900 text-marigold-200 hover:bg-marigold-400 hover:text-maroon-950 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://wa.me/919785267056"
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with Mahima Caterers on WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-800 text-emerald-100 hover:bg-emerald-600 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-bold text-marigold-300 mb-4">
              Explore Atelier
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "#hero" },
                { label: "Our Heritage", href: "#about" },
                { label: "Catering Services", href: "#services" },
                { label: "Wedding Functions", href: "#functions" },
                { label: "Wedding Packages", href: "#wedding" },
                { label: "Portfolio Gallery", href: "#gallery" },
                { label: "FAQs", href: "#faq" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-ivory-200/80 hover:text-marigold-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Indian Wedding Functions */}
          <div>
            <h4 className="font-serif text-xl font-bold text-marigold-300 mb-4">
              Wedding Functions
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Haldi & Mehndi Utsav", href: "#functions" },
                { label: "Sangeet & Cocktail Stage", href: "#functions" },
                { label: "Mandap & Varmala Decor", href: "#decorations" },
                { label: "Royal Wedding Catering", href: "#services" },
                { label: "Palace Reception Styling", href: "#wedding" },
                { label: "Client Testimonials", href: "#testimonials" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-ivory-200/80 hover:text-marigold-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-xl font-bold text-marigold-300 mb-4">
              Jaipur Studio
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-marigold-300 shrink-0 mt-1" />
                <span className="text-ivory-200/80 leading-relaxed">
                  Shop No B57, Ambedkar Nagar, Imli Phatak, Tonk Phatak, Jaipur,
                  Rajasthan 302015
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-marigold-300 shrink-0" />
                <a
                  href="tel:+919785267056"
                  className="text-ivory-200/80 hover:text-marigold-300 transition-colors"
                >
                  +91 97852 67056
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-marigold-300 shrink-0" />
                <a
                  href="mailto:info@mahimacaterers.com"
                  className="text-ivory-200/80 hover:text-marigold-300 transition-colors"
                >
                  info@mahimacaterers.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-champagne-400/25 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-ivory-200/75">
          <p>
            &copy; {new Date().getFullYear()} Mahima Caterers, Jaipur. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPolicyModal("privacy")}
              className="hover:text-marigold-300 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal("terms")}
              className="hover:text-marigold-300 transition-colors"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {policyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            policyModal === "privacy" ? "Privacy Policy" : "Terms of Service"
          }
          className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-950/85 backdrop-blur-sm p-4"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl border-2 border-champagne-400 bg-ivory-50 text-ink-900 p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-champagne-300 bg-white text-maroon-900 hover:bg-marigold-50"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-serif text-2xl font-bold text-maroon-900 mb-3">
              {policyModal === "privacy"
                ? "Privacy Policy"
                : "Terms of Service"}
            </h3>
            <p className="text-sm text-ink-600 leading-relaxed">
              {policyModal === "privacy"
                ? "Mahima Caterers respects your family's privacy. Contact details submitted through our enquiry form are used solely to coordinate wedding menu tastings, mandap decor consultations, and celebration proposals."
                : "Wedding catering, floral mandap styling, and destination planning dates are confirmed upon signed proposal and booking retainer. Tastings and theme customizations are scheduled directly with our Jaipur studio."}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
