"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ShieldCheck } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Directory", href: "/search" },
  { label: "Scanner", href: "/scan" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const isHome = pathname === "/";
  const overDarkHero = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          mobileOpen
            ? "border-b border-white/10 bg-navy-950 py-3.5"
            : scrolled
            ? "border-b border-navy-950/10 bg-white/95 py-2.5 shadow-sm backdrop-blur-xl"
            : overDarkHero
            ? "border-b border-white/10 bg-navy-950/90 py-3.5 backdrop-blur-md"
            : "border-b border-navy-950/10 bg-white/95 py-3.5 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex min-h-[44px] items-center gap-2.5 font-display text-lg font-bold tracking-tight"
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 group-active:scale-95 ${
                overDarkHero || mobileOpen
                  ? "bg-blue-500 text-white"
                  : "bg-navy-950 text-white"
              }`}
            >
              <ShieldCheck size={20} weight="regular" />
            </span>
            <span className={overDarkHero || mobileOpen ? "text-white" : "text-navy-950"}>
              BR Code
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? overDarkHero
                        ? "text-blue-300 font-semibold"
                        : "text-blue-600 font-semibold"
                      : overDarkHero
                      ? "text-white/85 hover:text-white hover:bg-white/10"
                      : "text-ink-muted hover:text-navy-950 hover:bg-surface-muted"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={`absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${
                        overDarkHero ? "bg-blue-300" : "bg-blue-600"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/dashboard"
              className={`hidden min-h-[44px] items-center rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-all active:scale-[0.96] lg:inline-flex ${
                pathname === "/dashboard"
                  ? overDarkHero || mobileOpen
                    ? "border-blue-300 bg-white/15 text-white"
                    : "border-blue-600 bg-blue-50 text-blue-600 font-semibold"
                  : overDarkHero || mobileOpen
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                  : "border-navy-950/15 bg-white text-navy-950 hover:bg-surface-muted"
              }`}
            >
              Dashboard
            </Link>

            <Link
              href="/register"
              className={`group hidden min-h-[44px] items-center gap-3 rounded-full pl-5 pr-1.5 text-sm font-semibold whitespace-nowrap transition-all active:scale-[0.96] sm:inline-flex ${
                overDarkHero || mobileOpen
                  ? "bg-white text-navy-950 hover:bg-blue-50"
                  : "bg-navy-950 text-white hover:bg-navy-800"
              }`}
            >
              <span>Register</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-105">
                <ArrowRight size={15} weight="regular" />
              </span>
            </Link>

            {/* Intuitive morphing 3-bar -> X hamburger toggle across mobile & tablet */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className={`group relative inline-flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border transition-colors lg:hidden ${
                overDarkHero || mobileOpen
                  ? "border-white/25 bg-white/10 text-white hover:border-blue-300/60 hover:bg-white/20"
                  : "border-navy-950/15 bg-white text-navy-950 hover:border-blue-600/40 hover:bg-blue-50"
              }`}
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 6.75 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="block h-[1.75px] w-5 origin-center rounded-full bg-current"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.2, ease: EASE }}
                className="block h-[1.75px] w-5 origin-center rounded-full bg-current group-hover:w-3.5 transition-[width]"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -6.75 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="block h-[1.75px] w-5 origin-center rounded-full bg-current"
              />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Fullscreen animated drawer menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at calc(100% - 36px) 36px)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at calc(100% - 36px) 36px)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at calc(100% - 36px) 36px)" }}
            transition={{ duration: 0.42, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
            className="fixed inset-x-0 bottom-0 top-[73px] z-40 flex flex-col justify-between overflow-y-auto bg-navy-950 p-6 text-white sm:p-8 lg:hidden"
          >
            <nav className="my-auto flex flex-col gap-1.5" aria-label="Drawer navigation">
              {[...NAV_ITEMS, { label: "My Dashboard", href: "/dashboard" }].map(
                (item, idx) => {
                  const active = pathname === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 16 }}
                      transition={{ duration: 0.32, delay: 0.05 + idx * 0.04, ease: EASE }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`group flex min-h-[54px] items-center justify-between rounded-2xl px-4 font-display text-2xl font-semibold transition-all active:scale-[0.98] ${
                          active
                            ? "bg-blue-600/25 text-blue-300 ring-1 ring-blue-300/30"
                            : "text-white hover:bg-white/10 hover:text-blue-300"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          size={18}
                          weight="regular"
                          className={`transition-transform duration-200 group-hover:translate-x-1 ${
                            active ? "text-blue-300" : "text-white/40 group-hover:text-blue-300"
                          }`}
                        />
                      </Link>
                    </motion.div>
                  );
                }
              )}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.32, delay: 0.25, ease: EASE }}
              className="pt-6"
            >
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="group flex min-h-[54px] items-center justify-between rounded-full bg-white pl-6 pr-2 text-sm font-semibold text-navy-950 transition-all hover:bg-blue-50 active:scale-[0.98]"
              >
                <span>Register</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight size={16} weight="regular" />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
