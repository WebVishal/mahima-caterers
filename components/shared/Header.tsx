"use client";

import React, { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { KalashIcon, ToranGarland } from "@/components/ui/IndianMotifs";

const NAV_LINKS = [
  { label: "Home", href: "#hero", id: "hero" },
  { label: "Heritage", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Functions", href: "#functions", id: "functions" },
  { label: "Packages", href: "#wedding", id: "wedding" },
  { label: "Decor", href: "#decorations", id: "decorations" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "FAQ", href: "#faq", id: "faq" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter(Boolean) as HTMLElement[];

    if (sections.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      id="navbar"
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-ivory-50/94 backdrop-blur-md border-b border-champagne-300/80 shadow-[0_8px_30px_rgba(66,8,19,0.08)] py-2.5"
          : "bg-ivory-50/82 backdrop-blur-sm border-b border-champagne-200/50 py-3.5"
      )}
    >
      {/* Top royal sindoor & gold hairline */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-maroon-900 via-marigold-500 to-maroon-900" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="group flex items-center gap-3 focus-visible:rounded-lg shrink-0"
          >
            <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-champagne-400 bg-maroon-900 text-marigold-200 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-wider">
                M
              </span>
              <span className="absolute -inset-1 rounded-full border border-marigold-400/40 pointer-events-none" />
            </div>
            <div className="leading-tight">
              <span className="block font-serif text-xl sm:text-2xl font-bold tracking-tight text-maroon-900">
                Mahima Caterers
              </span>
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-champagne-600 font-semibold">
                <span className="font-devanagari text-[11px] tracking-normal text-sindoor-600">
                  शुभ विवाह
                </span>
                <span>&bull; Jaipur</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={cn(
                    "relative px-2.5 py-2 text-[13px] font-medium transition-colors duration-200 rounded-full",
                    isActive
                      ? "text-maroon-900 font-semibold"
                      : "text-ink-700 hover:text-maroon-900"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-gradient-to-r from-sindoor-600 via-marigold-500 to-sindoor-600 transition-all duration-300",
                      isActive ? "w-5 opacity-100" : "w-0 opacity-0"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://wa.me/919785267056"
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-emerald-700/30 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-maroon-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50 border border-champagne-400/60 shadow-sm transition-all duration-300 hover:bg-sindoor-700 hover:shadow-champagne hover:-translate-y-0.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-marigold-300" />
              <span>Book Date</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400/70 bg-white/90 text-maroon-900 shadow-sm transition-colors hover:bg-marigold-50"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={cn(
          "xl:hidden fixed inset-x-0 top-[63px] bottom-0 z-40 transition-all duration-300 ease-out",
          mobileOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-2"
        )}
      >
        <div
          className="absolute inset-0 bg-maroon-950/45 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <nav
          aria-label="Mobile Navigation"
          className="relative mx-4 mt-2 max-h-[82vh] overflow-y-auto rounded-2xl border-2 border-champagne-400/70 bg-ivory-50/98 p-5 shadow-royal-lg"
        >
          <ToranGarland className="-mt-2 mb-2" />
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-2 font-script text-2xl text-rani-600">
              <KalashIcon className="text-sindoor-600" />
              Atithi Devo Bhava
            </span>
            <span className="font-devanagari text-xs font-semibold text-maroon-800">
              जयपुर
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-marigold-100 text-maroon-900 border border-marigold-300"
                      : "bg-white text-ink-700 hover:bg-ivory-100 border border-champagne-200/70"
                  )}
                >
                  <span>{link.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-sindoor-600" />
                </a>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-champagne-200 flex flex-col sm:flex-row gap-2.5">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-maroon-900 px-5 py-3 text-sm font-semibold text-ivory-50 shadow-sm hover:bg-sindoor-700 transition-colors"
            >
              <Sparkles className="h-4 w-4 text-marigold-300" />
              Book Consultation
            </a>
            <a
              href="https://wa.me/919785267056"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700/30 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href="tel:+919785267056"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-champagne-400 bg-white px-5 py-3 text-sm font-semibold text-maroon-900 hover:bg-ivory-100 transition-colors"
            >
              <Phone className="h-4 w-4 text-champagne-600" />
              Call Now
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
