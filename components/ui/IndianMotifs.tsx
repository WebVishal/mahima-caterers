"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * Intricate Rajasthani Mandala Motif for subtle editorial watermarks
 */
export function MandalaWatermark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      className={cn(
        "pointer-events-none select-none text-champagne-400/20 animate-mandala-spin",
        className
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <circle cx="120" cy="120" r="106" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="88" />
      <circle cx="120" cy="120" r="62" strokeDasharray="2 4" />
      <circle cx="120" cy="120" r="34" />
      <circle cx="120" cy="120" r="14" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x2 = 120 + Math.cos(angle) * 106;
        const y2 = 120 + Math.sin(angle) * 106;
        return (
          <g key={i}>
            <line x1="120" y1="120" x2={x2} y2={y2} strokeOpacity="0.45" />
            <path
              d="M120 32 Q132 58 120 84 Q108 58 120 32 Z"
              transform={`rotate(${i * 30} 120 120)`}
            />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Traditional Marigold & Mango-leaf Toran Garland border accent
 */
export function ToranGarland({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("w-full overflow-hidden pointer-events-none select-none", className)}
    >
      <svg
        viewBox="0 0 1200 44"
        preserveAspectRatio="none"
        className="w-full h-7 sm:h-9 text-marigold-500"
      >
        <path
          d="M0 4 Q75 34 150 4 Q225 34 300 4 Q375 34 450 4 Q525 34 600 4 Q675 34 750 4 Q825 34 900 4 Q975 34 1050 4 Q1125 34 1200 4"
          fill="none"
          stroke="#CFA04B"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        {Array.from({ length: 16 }).map((_, i) => {
          const cx = 37 + i * 75;
          const isMarigold = i % 2 === 0;
          return (
            <g key={i}>
              <circle
                cx={cx}
                cy={19}
                r={5.5}
                fill={isMarigold ? "#F59E0B" : "#D81B60"}
                fillOpacity="0.85"
              />
              <circle
                cx={cx}
                cy={19}
                r={2}
                fill="#FEF3C7"
              />
              <path
                d={`M${cx - 12} 9 L${cx - 8} 19 L${cx - 16} 16 Z`}
                fill="#047857"
                fillOpacity="0.7"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Traditional Brass Diya & Lotus ornament divider
 */
export function DiyaDivider({
  light = false,
  className,
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center gap-3", className)}
    >
      <span
        className={cn(
          "h-px w-12 sm:w-16",
          light ? "bg-champagne-300/50" : "bg-champagne-400/70"
        )}
      />
      <svg
        viewBox="0 0 36 28"
        className="w-7 h-5 animate-diya-glow"
        fill="none"
      >
        {/* Flame */}
        <path
          d="M18 2 C20.5 6 22 9 18 13 C14 9 15.5 6 18 2 Z"
          fill="#F59E0B"
        />
        <path
          d="M18 5.5 C19.3 7.8 19.8 9.6 18 11.5 C16.2 9.6 16.7 7.8 18 5.5 Z"
          fill="#FEF3C7"
        />
        {/* Brass Diya Bowl */}
        <path
          d="M6 15 Q18 25 30 15 Q24 17 18 17 Q12 17 6 15 Z"
          fill={light ? "#E2C17A" : "#B5822D"}
        />
        <ellipse
          cx="18"
          cy="22"
          rx="6"
          ry="1.8"
          fill={light ? "#CFA04B" : "#8E611B"}
        />
      </svg>
      <span
        className={cn(
          "h-px w-12 sm:w-16",
          light ? "bg-champagne-300/50" : "bg-champagne-400/70"
        )}
      />
    </div>
  );
}

/**
 * Traditional Sacred Kalash Icon for auspicious eyebrow badges
 */
export function KalashIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn("w-4 h-4", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 9 C6 12 6 17 9.5 19.5 L14.5 19.5 C18 17 18 12 16 9 Z" />
      <path d="M9 9 L15 9" />
      <circle cx="12" cy="6.5" r="2.2" />
      <path d="M7 7.5 L9.5 9 M17 7.5 L14.5 9 M12 2.5 L12 4.3" />
      <path d="M8.5 21 L15.5 21" />
    </svg>
  );
}

/**
 * Subtle floating marigold & rose petals (desktop only, non-intrusive)
 */
const PETALS = [
  { left: "7%", delay: "0s", duration: "15s", color: "#F59E0B", size: 11 },
  { left: "22%", delay: "4s", duration: "17s", color: "#D81B60", size: 10 },
  { left: "48%", delay: "2s", duration: "16s", color: "#F59E0B", size: 9 },
  { left: "76%", delay: "6s", duration: "14s", color: "#E05A00", size: 11 },
  { left: "91%", delay: "1s", duration: "18s", color: "#D81B60", size: 10 },
];

export function FloatingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden hidden md:block"
    >
      {PETALS.map((p, idx) => (
        <span
          key={idx}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: `${p.size}px`,
            height: `${p.size * 1.35}px`,
            backgroundColor: p.color,
          }}
          className="absolute -top-6 rounded-[65%_35%_65%_35%] opacity-0 animate-petal-fall shadow-sm"
        />
      ))}
    </div>
  );
}
