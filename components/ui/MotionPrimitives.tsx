"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { DiyaDivider, KalashIcon } from "@/components/ui/IndianMotifs";

type RevealDirection = "up" | "down" | "left" | "right" | "scale" | "fade";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
}

const directionOffsetMap: Record<RevealDirection, string> = {
  up: "opacity-0 translate-y-5",
  down: "opacity-0 -translate-y-5",
  left: "opacity-0 translate-x-5",
  right: "opacity-0 -translate-x-5",
  scale: "opacity-0 scale-[0.97]",
  fade: "opacity-0",
};

const directionVisibleMap: Record<RevealDirection, string> = {
  up: "opacity-100 translate-y-0",
  down: "opacity-100 translate-y-0",
  left: "opacity-100 translate-x-0",
  right: "opacity-100 translate-x-0",
  scale: "opacity-100 scale-100",
  fade: "opacity-100",
};

export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 600,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Start visible in SSR HTML for crawlability, LCP, and zero-JS fallback
  const [phase, setPhase] = useState<"visible" | "hidden">("visible");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setPhase("visible");
      return;
    }

    const rect = node.getBoundingClientRect();
    // Only animate elements that are currently below the viewport fold
    if (rect.top > window.innerHeight * 0.96) {
      setPhase("hidden");
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("visible");
          if (once) observer.unobserve(node);
        } else if (!once) {
          setPhase("hidden");
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={cn(
        "transition-all will-change-transform",
        phase === "visible"
          ? directionVisibleMap[direction]
          : directionOffsetMap[direction],
        className
      )}
    >
      {children}
    </div>
  );
}

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export function TiltCard({
  children,
  className,
  intensity = 7,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      setCanHover(finePointer.matches && !reducedMotion.matches);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -intensity;
    const rotateY = ((x - centerX) / centerX) * intensity;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.14,
    });
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
    );
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className={cn(
        "relative transition-transform duration-300 ease-out will-change-transform",
        className
      )}
    >
      {children}
      {canHover && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.85), transparent 60%)`,
          }}
        />
      )}
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  devanagariAccent?: string;
  scriptAccent?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  devanagariAccent,
  scriptAccent,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCentered ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2.5 mb-3",
          isCentered && "justify-center"
        )}
      >
        <span
          className={cn(
            "h-px w-7",
            light ? "bg-champagne-300/70" : "bg-champagne-400"
          )}
        />
        <KalashIcon
          className={cn(
            "shrink-0",
            light ? "text-champagne-300" : "text-sindoor-600"
          )}
        />
        <span
          className={cn(
            "text-xs font-semibold uppercase tracking-[0.26em]",
            light ? "text-champagne-200" : "text-maroon-800"
          )}
        >
          {eyebrow}
        </span>
        {devanagariAccent && (
          <span
            className={cn(
              "font-devanagari text-xs font-medium tracking-normal",
              light ? "text-champagne-300/90" : "text-champagne-600"
            )}
          >
            &bull; {devanagariAccent}
          </span>
        )}
        <span
          className={cn(
            "h-px w-7",
            light ? "bg-champagne-300/70" : "bg-champagne-400"
          )}
        />
      </div>

      {scriptAccent && (
        <p
          className={cn(
            "font-script text-3xl sm:text-4xl leading-none mb-1",
            light ? "text-marigold-200" : "text-rani-600"
          )}
        >
          {scriptAccent}
        </p>
      )}

      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.14]",
          light ? "text-ivory-50" : "text-ink-900"
        )}
      >
        {title}
      </h2>

      <DiyaDivider
        light={light}
        className={cn("mt-4", isCentered ? "justify-center" : "justify-start")}
      />

      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed",
            light ? "text-ivory-200/90" : "text-ink-500"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface AnimatedStatProps {
  value: number;
  suffix?: string;
  label: string;
}

export function AnimatedStat({ value, suffix = "+", label }: AnimatedStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || hasAnimated) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(value);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1100;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-serif text-3xl sm:text-4xl font-semibold text-maroon-900">
        {display}
        <span className="text-marigold-600">{suffix}</span>
      </div>
      <div className="mt-1 text-xs sm:text-sm font-medium uppercase tracking-wider text-ink-500">
        {label}
      </div>
    </div>
  );
}
