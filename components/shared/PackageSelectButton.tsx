"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PackageSelectButtonProps {
  packageId: string;
  label: string;
  featured?: boolean;
}

export function PackageSelectButton({
  packageId,
  label,
  featured = false,
}: PackageSelectButtonProps) {
  const handleSelectPackage = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("mahima:select-package", { detail: packageId })
      );
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button
      type="button"
      onClick={handleSelectPackage}
      className={cn(
        "group mt-auto w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-sm font-semibold tracking-wide transition-all duration-300",
        featured
          ? "bg-marigold-400 text-maroon-950 hover:bg-marigold-300 shadow-champagne"
          : "bg-maroon-900 text-ivory-50 hover:bg-sindoor-700"
      )}
    >
      <span>{label}</span>
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}
