"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GlassNavPill from "./GlassNavPill";
import MobileMenu from "./MobileMenu";
import { siteData } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-[64px] lg:h-[72px] flex items-center font-sans transition-all duration-300 ${
          scrolled
            ? "bg-[#F6F4F1]/85 backdrop-blur-xl shadow-[0_1px_0_rgba(28,27,29,0.08)]"
            : "bg-transparent"
        }`}
      >
        <div className="site-container w-full flex items-center justify-between gap-3">
          {/* Left Full Brand Name + Official MIP SVG */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none min-w-0"
            aria-label="MIP Engineering Limited Home"
          >
            <img
              src="/brand/mip_logo.svg"
              alt="MIP Engineering Limited emblem"
              className="h-[34px] lg:h-[40px] w-auto flex-shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-sans font-semibold text-sm sm:text-base lg:text-[17px] tracking-tight text-[#1C1B1D] leading-tight truncate">
              MIP Engineering Limited
            </span>
          </Link>

          {/* Center Floating Glass Pill Nav (Desktop) */}
          <GlassNavPill />

          {/* Right Quiet Text Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            {siteData.rightNavLinks.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[13px] font-medium transition-colors duration-200 py-1 ${
                    active
                      ? "text-[#E5232A] font-semibold"
                      : "text-[#555356] hover:text-[#E5232A]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Animated Hamburger Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden w-11 h-11 rounded-full bg-white/85 backdrop-blur-md border border-[#1C1B1D]/10 text-[#1C1B1D] flex flex-col items-center justify-center gap-[5px] shadow-xs active:scale-95 transition-all duration-200"
          >
            <span
              className={`block h-[1.75px] w-5 bg-current rounded-full transition-all duration-300 ${
                mobileOpen ? "translate-y-[6.75px] rotate-45 bg-[#E5232A]" : ""
              }`}
            />
            <span
              className={`block h-[1.75px] w-5 bg-current rounded-full transition-all duration-200 ${
                mobileOpen ? "opacity-0 scale-x-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-[1.75px] w-5 bg-current rounded-full transition-all duration-300 ${
                mobileOpen ? "-translate-y-[6.75px] -rotate-45 bg-[#E5232A]" : ""
              }`}
            />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        currentPath={pathname}
      />
    </>
  );
}
