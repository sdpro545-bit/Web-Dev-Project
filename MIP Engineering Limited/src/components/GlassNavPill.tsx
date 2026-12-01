"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteData } from "@/data/site";

export default function GlassNavPill() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary Navigation"
      className="hidden lg:flex items-center gap-1 pl-4 pr-1.5 py-1.5 rounded-full bg-white/75 backdrop-blur-2xl border border-white/85 shadow-[0_8px_32px_rgba(28,27,29,0.08)]"
    >
      {siteData.pillNavLinks.map((item) => {
        const isActive =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 ${
              isActive
                ? "text-[#1C1B1D] font-semibold bg-white/90 shadow-xs"
                : "text-[#555356] hover:text-[#1C1B1D]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}

      <Link
        href="/contact"
        className="ml-2 inline-flex items-center justify-center h-9 px-5 rounded-full bg-[#1C1B1D] hover:bg-[#E5232A] text-white text-[13px] font-semibold transition-colors duration-300"
      >
        Contact us
      </Link>
    </nav>
  );
}
