"use client";

import { useState } from "react";
import { Film } from "lucide-react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({ size = "md", className = "" }: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  const sizeStyles = {
    sm: "h-9 px-2 py-1 rounded-lg",
    md: "h-11 px-2.5 py-1 rounded-xl",
    lg: "h-14 px-3.5 py-1.5 rounded-xl",
  }[size];

  const imgDimensions = {
    sm: "h-7 w-[42px]",
    md: "h-9 w-[54px]",
    lg: "h-11 w-[66px]",
  }[size];

  return (
    <div
      className={`inline-flex items-center gap-3 group select-none ${className}`}
    >
      <div
        className={`relative flex items-center justify-center bg-white shadow-[0_6px_24px_rgba(255,90,31,0.18)] ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-[1.03] ${sizeStyles}`}
      >
        {!hasError ? (
          <img
            src="/api/assets/logo"
            alt="Curry Canva original logo"
            width={1536}
            height={1024}
            onError={() => setHasError(true)}
            className={`object-contain ${imgDimensions}`}
          />
        ) : (
          <span className="inline-flex items-center gap-1 text-xs font-bold tracking-tight text-[#d92027]">
            <Film className="h-4 w-4" />
            CC
          </span>
        )}
      </div>

      <div className="flex flex-col leading-none">
        <span className="font-display text-sm sm:text-base font-bold tracking-wide text-white transition-colors group-hover:text-amber-300">
          CURRY CANVA
        </span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">
          AI Video Studio
        </span>
      </div>
    </div>
  );
}
