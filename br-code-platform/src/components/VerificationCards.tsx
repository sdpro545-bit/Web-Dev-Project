"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MagnifyingGlass, QrCode, Scan } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { CardReveal } from "@/components/MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

const CARDS = [
  {
    key: "scan",
    title: "Scan a Photo",
    body: "Upload a portrait, drop it in, paste it, or snap a picture with your phone to see who it belongs to.",
    cta: "Scan Photo",
    href: "/scan",
    icon: Scan,
    cardClass: "border border-navy-950/10 bg-white text-navy-950",
    activeRing:
      "ring-2 ring-blue-500 shadow-[0_22px_50px_-14px_rgba(22,85,214,0.28)] border-blue-500/50",
    idleShadow: "shadow-sm",
    sheenClass:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(47,123,255,0.12),transparent_65%)]",
    iconClass: "bg-surface-muted text-navy-950",
    iconActiveClass: "bg-blue-600 text-white shadow-sm",
    bodyClass: "text-ink-muted",
    btnClass: "bg-navy-950 text-white hover:bg-navy-800",
    capClass: "bg-blue-500 text-white",
    topBarClass: "from-blue-600 via-blue-400 to-blue-600",
  },
  {
    key: "lookup",
    title: "Lookup BR ID",
    body: "Search by a person's name, business name, or their BR-XXXXXX code to open their profile directly.",
    cta: "Lookup BR ID",
    href: "/search",
    icon: MagnifyingGlass,
    cardClass: "border border-blue-500/20 bg-blue-50 text-navy-950",
    activeRing:
      "ring-2 ring-blue-600 shadow-[0_22px_50px_-14px_rgba(22,85,214,0.34)] border-blue-600/60",
    idleShadow: "shadow-sm",
    sheenClass:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(22,85,214,0.14),transparent_65%)]",
    iconClass: "bg-white text-blue-600",
    iconActiveClass: "bg-blue-600 text-white shadow-sm",
    bodyClass: "text-ink-muted",
    btnClass: "bg-blue-600 text-white hover:bg-blue-500",
    capClass: "bg-white text-blue-600",
    topBarClass: "from-blue-600 via-navy-800 to-blue-600",
  },
  {
    key: "card",
    title: "Scan BR Card",
    body: "Every member gets a clean BR Card with a scannable code that works on phones, flyers, and printed ID badges.",
    cta: "View Sample BR Card",
    href: "/p/BR-A91X72",
    icon: QrCode,
    cardClass: "border border-white/10 bg-navy-900 text-white",
    activeRing:
      "ring-2 ring-blue-300 shadow-[0_24px_56px_-14px_rgba(47,123,255,0.48)] border-blue-300/60",
    idleShadow: "shadow-md",
    sheenClass:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(143,186,255,0.22),transparent_65%)]",
    iconClass: "bg-white/10 text-blue-300",
    iconActiveClass: "bg-blue-500 text-white shadow-sm",
    bodyClass: "text-blue-50/85",
    btnClass: "bg-white text-navy-950 hover:bg-blue-50",
    capClass: "bg-blue-600 text-white",
    topBarClass: "from-blue-300 via-blue-500 to-blue-300",
  },
];

export function VerificationCards() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReduced) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CARDS.length);
    }, 2800);
    return () => clearInterval(id);
  }, [paused, prefersReduced]);

  return (
    <div className="mt-12" onMouseLeave={() => setPaused(false)}>
      <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
        {CARDS.map((card, idx) => {
          const Icon = card.icon;
          const isActive = activeIdx === idx;
          return (
            <CardReveal key={card.key} delay={idx * 0.09} className="h-full min-w-0">
              <motion.article
                onMouseEnter={() => {
                  setPaused(true);
                  setActiveIdx(idx);
                }}
                onFocus={() => {
                  setPaused(true);
                  setActiveIdx(idx);
                }}
                onBlur={() => setPaused(false)}
                onClick={() => setActiveIdx(idx)}
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        y: isActive ? -6 : 0,
                        scale: isActive ? 1.015 : 1,
                      }
                }
                transition={{ duration: 0.38, ease: EASE }}
                className={`relative flex h-full min-w-0 flex-col justify-between gap-7 overflow-hidden rounded-[24px] p-6 transition-[box-shadow,border-color] duration-300 sm:gap-8 sm:p-8 ${
                  card.cardClass
                } ${isActive ? card.activeRing : card.idleShadow}`}
              >
                {/* Soft radial display glow when active */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className={`pointer-events-none absolute inset-0 ${card.sheenClass}`}
                />

                {/* Top highlight bar sweep when active */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    scaleX: isActive ? 1 : 0,
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r ${card.topBarClass}`}
                />

                <div className="relative z-10 min-w-0">
                  <motion.span
                    animate={
                      prefersReduced
                        ? undefined
                        : {
                            scale: isActive ? 1.08 : 1,
                            rotate: isActive ? -3 : 0,
                          }
                    }
                    transition={{ duration: 0.32, ease: EASE }}
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                      isActive ? card.iconActiveClass : card.iconClass
                    }`}
                  >
                    <Icon size={26} weight="regular" />
                  </motion.span>
                  <h3 className="mt-5 font-display text-2xl font-bold sm:mt-6">
                    {card.title}
                  </h3>
                  <p className={`mt-3 text-sm leading-relaxed ${card.bodyClass}`}>
                    {card.body}
                  </p>
                </div>

                <div className="relative z-10">
                  <Link
                    href={card.href}
                    className={`group inline-flex min-h-[46px] max-w-full items-center gap-3 whitespace-nowrap rounded-full pl-5 pr-1.5 text-[13px] font-semibold transition-all active:scale-[0.97] sm:text-sm ${card.btnClass}`}
                  >
                    <span className="truncate">{card.cta}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                        isActive ? "translate-x-0.5 scale-105" : ""
                      } group-hover:translate-x-0.5 ${card.capClass}`}
                    >
                      <ArrowRight size={15} weight="regular" />
                    </span>
                  </Link>
                </div>
              </motion.article>
            </CardReveal>
          );
        })}
      </div>

      {/* Subtle interactive spotlight indicator for mobile & desktop */}
      <div
        className="mt-6 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Highlight verification option"
      >
        {CARDS.map((card, idx) => {
          const isActive = activeIdx === idx;
          return (
            <button
              key={card.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Highlight ${card.title}`}
              onClick={() => {
                setPaused(true);
                setActiveIdx(idx);
              }}
              className="group inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-8 bg-blue-600"
                    : "w-2 bg-navy-950/20 group-hover:bg-blue-500/50"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
