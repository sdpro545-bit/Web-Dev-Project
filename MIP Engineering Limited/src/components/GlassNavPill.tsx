"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { siteData } from "@/data/site";

export default function GlassNavPill() {
  const pathname = usePathname();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const activeHref =
    siteData.pillNavLinks.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    )?.href ?? null;

  const targetHref = hoveredHref ?? activeHref;

  return (
    <nav
      aria-label="Primary Navigation"
      onMouseLeave={() => setHoveredHref(null)}
      className="hidden lg:flex items-center gap-1 pl-2 pr-1.5 py-1.5 rounded-full bg-white/80 backdrop-blur-2xl border border-white/90 shadow-[0_8px_32px_rgba(28,27,29,0.08)] font-sans"
    >
      {siteData.pillNavLinks.map((item) => {
        const isHighlighted = targetHref === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onMouseEnter={() => setHoveredHref(item.href)}
            onFocus={() => setHoveredHref(item.href)}
            className="relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 whitespace-nowrap"
          >
            {isHighlighted && (
              <motion.span
                layoutId="nav-pill-red"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#E5232A] shadow-sm"
                aria-hidden="true"
              />
            )}
            <span
              className={`relative z-10 transition-colors duration-200 ${
                isHighlighted ? "text-white font-semibold" : "text-[#555356] hover:text-[#1C1B1D]"
              }`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}

      <Link
        href="/contact"
        className="ml-1.5 inline-flex items-center justify-center h-9 px-5 rounded-full bg-[#1C1B1D] hover:bg-[#E5232A] text-white text-[13px] font-semibold transition-colors duration-300 whitespace-nowrap"
      >
        Contact us
      </Link>
    </nav>
  );
}
