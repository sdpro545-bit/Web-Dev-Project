"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const useLightNav = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeHref = hoveredHref ?? pathname;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-indigo-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <header
        className={`fixed inset-x-0 z-40 h-16 transition-all duration-300 lg:h-[72px] ${
          scrolled
            ? "top-0 border-b border-indigo-700/15 bg-white/95 backdrop-blur-md shadow-sm"
            : isHome
              ? "top-3 bg-transparent sm:top-4"
              : "top-0 border-b border-indigo-700/10 bg-white/95 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto flex h-full max-w-[1380px] items-center justify-between gap-4 ${
            useLightNav ? "px-6 sm:px-10" : "px-5 sm:px-8"
          }`}
        >
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 rounded-full py-1 pr-2 transition-opacity hover:opacity-90"
            aria-label={SITE.displayName}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-indigo-700/10 lg:h-10 lg:w-10">
              <Image
                src="/brand/tedwal_logo.svg"
                alt="Tedwal Global Resources Ltd shield emblem"
                width={36}
                height={44}
                className="h-full w-auto object-contain"
                priority
              />
            </span>
            <span
              className={`truncate font-display text-sm font-semibold tracking-tight transition-colors sm:text-base ${
                useLightNav ? "text-white" : "text-indigo-900"
              }`}
            >
              {SITE.displayName}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isHighlighted =
                item.href === "/"
                  ? activeHref === "/"
                  : activeHref.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  className={`relative rounded-full px-3.5 py-2 font-sans text-sm font-medium tracking-[-0.01em] transition-colors ${
                    useLightNav
                      ? isHighlighted
                        ? "text-white"
                        : "text-white/85 hover:text-white"
                      : isHighlighted
                        ? "text-indigo-900"
                        : "text-indigo-900/75 hover:text-indigo-900"
                  }`}
                >
                  {isHighlighted ? (
                    <motion.span
                      layoutId="header-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        useLightNav ? "bg-white/15 backdrop-blur-sm" : "bg-indigo-100/80"
                      }`}
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/contact"
              className={`group hidden items-center gap-2 rounded-full py-2 pl-5 pr-2 font-sans text-sm font-medium tracking-[-0.01em] shadow-sm transition-all sm:inline-flex ${
                useLightNav
                  ? "bg-green-400 text-indigo-900 hover:bg-white"
                  : "bg-green-500 text-white hover:bg-green-700"
              }`}
            >
              <span>Contact us</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-900 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-indigo-900 shadow-sm ring-1 ring-indigo-700/15 transition-all hover:bg-indigo-50 hover:ring-indigo-700/30 active:bg-indigo-100 lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <Menu className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
