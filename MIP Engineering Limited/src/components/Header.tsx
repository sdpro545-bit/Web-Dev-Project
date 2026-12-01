"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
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
        className={`fixed top-0 inset-x-0 z-50 h-[60px] lg:h-[68px] flex items-center transition-all duration-300 ${
          scrolled
            ? "bg-[#F6F4F1]/80 backdrop-blur-xl shadow-[0_1px_0_rgba(28,27,29,0.08)]"
            : "bg-transparent"
        }`}
      >
        <div className="site-container w-full flex items-center justify-between gap-4">
          {/* Left Wordmark + Official MIP SVG */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="MIP Engineering Limited Home"
          >
            <img
              src="/brand/mip_logo.svg"
              alt="MIP Engineering Limited emblem"
              className="h-[34px] lg:h-[42px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display font-semibold text-base lg:text-lg tracking-tight text-[#1C1B1D]">
              MIP Engineering
            </span>
          </Link>

          {/* Center Floating Glass Pill Nav (Desktop) */}
          <GlassNavPill />

          {/* Right Quiet Text Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-6">
            {siteData.rightNavLinks.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] font-medium transition-colors ${
                    active ? "text-[#1C1B1D] font-semibold" : "text-[#555356] hover:text-[#1C1B1D]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden w-11 h-11 rounded-full bg-white/80 backdrop-blur-md border border-[#1C1B1D]/10 text-[#1C1B1D] flex items-center justify-center shadow-xs active:scale-95 transition-transform"
          >
            <Menu size={20} strokeWidth={1.75} />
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
