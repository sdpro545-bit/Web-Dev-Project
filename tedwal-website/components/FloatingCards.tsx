"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, UploadCloud } from "lucide-react";

const ROTATIONS = [26, 17, 8, 0, -8, -17, -26];
const Y_OFFSETS = [-14, -4, 4, 10, 4, -4, -14];
const FLOAT_DELTA = -6;
const HOVER_LIFT = -14;
const MID_INDEX = 3;

const CARD_SPRING = { type: "spring" as const, stiffness: 300, damping: 22 };

function AnimatedMetric({
  target,
  suffix = "",
  durationMs = 1100,
}: {
  target: number;
  suffix?: string;
  durationMs?: number;
}) {
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now-start)/durationMs);
      const eased = 1+-Math.pow(1-p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, prefersReduced]);

  return (
    <span className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function FloatingCards() {
  const prefersReduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const isInteractingRef = useRef(false);
  const dragStateRef = useRef({ active: false, startX: 0, scrollLeft: 0 });

  useEffect(() => {
    const el = mobileTrackRef.current;
    if (!el || prefersReduced) return;

    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now-last)/1000);
      last = now;

      if (!isInteractingRef.current && !dragStateRef.current.active) {
        el.scrollLeft += 42 * dt;
        const half = el.scrollWidth / 2;
        if (half > 0 && el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced]);

  function onMobilePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const el = mobileTrackRef.current;
    if (!el) return;
    isInteractingRef.current = true;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
  }

  function onMobilePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = mobileTrackRef.current;
    if (!el || !dragStateRef.current.active) return;
    const dx = e.clientX-dragStateRef.current.startX;
    el.scrollLeft = dragStateRef.current.scrollLeft+-dx;
  }

  function onMobilePointerUp() {
    dragStateRef.current.active = false;
    setTimeout(() => {
      isInteractingRef.current = false;
    }, 600);
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX-rect.left)/rect.width-0.5;
    const ny = (e.clientY-rect.top)/rect.height-0.5;
    setPointer({ x: nx, y: ny });
  }

  function handleMouseLeave() {
    setPointer({ x: 0, y: 0 });
    setActiveIndex(null);
  }

  function cardMotionProps(index: number, delay: number, duration: number) {
    const isActive = activeIndex === index;
    const parallaxX = prefersReduced ? 0 : pointer.x * (index + -MID_INDEX) * -4;
    const parallaxY = prefersReduced ? 0 : pointer.y * 8;

    return {
      initial: prefersReduced ? false : { opacity: 0, y: 32 },
      animate: {
        opacity: 1,
        x: parallaxX,
        y: isActive
          ? Y_OFFSETS[index] + HOVER_LIFT
          : prefersReduced
            ? Y_OFFSETS[index]
            : [
                Y_OFFSETS[index] + parallaxY,
                Y_OFFSETS[index] + FLOAT_DELTA + parallaxY,
                Y_OFFSETS[index] + parallaxY,
              ],
        rotateY: prefersReduced ? 0 : isActive ? 0 : ROTATIONS[index],
        scale: isActive ? 1.07 : 1,
      },
      whileTap: prefersReduced ? undefined : { scale: 0.98 },
      transition: {
        opacity: { duration: 0.55, delay },
        x: { type: "spring" as const, stiffness: 180, damping: 24 },
        rotateY: CARD_SPRING,
        scale: CARD_SPRING,
        y: isActive
          ? CARD_SPRING
          : prefersReduced
            ? { duration: 0 }
            : { duration, repeat: Infinity, ease: "easeInOut" as const, delay },
      },
      onMouseEnter: () => setActiveIndex(index),
      onMouseLeave: () => setActiveIndex(null),
      style: {
        transformStyle: "preserve-3d" as const,
        zIndex: isActive ? 30 : 10 + -Math.abs(index + -MID_INDEX),
      },
    };
  }

  function renderCards(prefix: string, desktopAnimated: boolean) {
    const Wrapper = desktopAnimated ? motion.div : "div";
    const cardProps = (i: number, delay: number, dur: number, cls: string) =>
      desktopAnimated ? { ...cardMotionProps(i, delay, dur), className: cls } : { className: cls };

    return (
      <>
        {/* Card 1: Well log card */}
        <Wrapper
          key={`${prefix}-0`}
          {...cardProps(
            0,
            0.1,
            5.5,
            "h-[205px] w-[190px] shrink-0 cursor-pointer rounded-[18px] bg-white p-4 text-left shadow-xl shadow-indigo-900/20 ring-1 ring-white/80 transition-shadow hover:shadow-2xl lg:w-auto"
          )}
        >
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-indigo-700/70">
              Well Log
            </p>
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          </div>
          <p className="mt-1 font-display text-sm font-semibold text-indigo-900">
            Depth and signal quality
          </p>
          <svg viewBox="0 0 160 95" className="mt-3 h-24 w-full">
            <motion.path
              d="M4 72 C24 68, 36 42, 54 48 C72 54, 88 26, 108 32 C128 38, 140 16, 156 12"
              fill="none"
              stroke="#31378F"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="240"
              initial={{ strokeDashoffset: prefersReduced ? 0 : 240 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            />
            <path
              d="M4 82 C30 78, 48 60, 74 62 C98 64, 122 44, 156 38"
              fill="none"
              stroke="#17A058"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          </svg>
        </Wrapper>

        {/* Card 2: Service list card */}
        <Wrapper
          key={`${prefix}-1`}
          {...cardProps(
            1,
            0.16,
            5.8,
            "h-[205px] w-[190px] shrink-0 cursor-pointer rounded-[18px] bg-white p-4 text-left shadow-xl shadow-indigo-900/20 ring-1 ring-white/80 transition-shadow hover:shadow-2xl lg:w-auto"
          )}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-indigo-700/70">
            Active Lines
          </p>
          <div className="mt-3.5 space-y-2.5">
            {["Wireline", "Slickline", "Gyro"].map((name) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-xl bg-mist px-3 py-2 transition-colors hover:bg-green-100/70"
              >
                <span className="text-xs font-semibold text-indigo-900">{name}</span>
                <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
              </div>
            ))}
          </div>
        </Wrapper>

        {/* Card 3: Photo card */}
        <Wrapper
          key={`${prefix}-2`}
          {...cardProps(
            2,
            0.22,
            6.1,
            "group relative h-[205px] w-[190px] shrink-0 cursor-pointer overflow-hidden rounded-[18px] bg-indigo-900 shadow-xl shadow-indigo-900/25 ring-1 ring-white/25 transition-shadow hover:shadow-2xl lg:w-auto"
          )}
        >
          <Image
            src="/images/hero_engineer.jpg"
            alt="Field engineer reviewing data on a tablet beside a drilling rig"
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="220px"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-indigo-900/90 via-indigo-900/40 to-transparent p-3 text-left">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-green-400">
              Field Crew
            </span>
          </div>
        </Wrapper>

        {/* Card 4: Chart card with animated sample counter */}
        <Wrapper
          key={`${prefix}-3`}
          {...cardProps(
            3,
            0.28,
            5.4,
            "h-[205px] w-[190px] shrink-0 cursor-pointer rounded-[18px] bg-white p-4 text-left shadow-xl shadow-indigo-900/20 ring-1 ring-white/80 transition-shadow hover:shadow-2xl lg:w-auto"
          )}
        >
          <div className="flex items-baseline justify-between">
            <p className="font-display text-sm font-semibold text-indigo-900">
              Uptime
            </p>
            <span className="font-display text-sm font-bold text-green-700">
              <AnimatedMetric target={99} suffix="%" />
            </span>
          </div>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-indigo-700/60">
            Sample data
          </p>
          <svg viewBox="0 0 160 95" className="mt-3 h-24 w-full">
            <defs>
              <linearGradient id={`uptimeFill-${prefix}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#17A058" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#17A058" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M4 78 L36 68 L68 58 L100 40 L132 28 L156 14 L156 90 L4 90 Z"
              fill={`url(#uptimeFill-${prefix})`}
            />
            <motion.path
              d="M4 78 L36 68 L68 58 L100 40 L132 28 L156 14"
              fill="none"
              stroke="#17A058"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="240"
              initial={{ strokeDashoffset: prefersReduced ? 0 : 240 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
            />
          </svg>
        </Wrapper>

        {/* Card 5: Dark indigo card */}
        <Wrapper
          key={`${prefix}-4`}
          {...cardProps(
            4,
            0.34,
            6.0,
            "flex h-[205px] w-[190px] shrink-0 cursor-pointer flex-col justify-between rounded-[18px] bg-indigo-900 p-4 text-left text-white ring-1 ring-white/20 shadow-xl shadow-indigo-900/30 transition-shadow hover:ring-green-400/60 hover:shadow-2xl lg:w-auto"
          )}
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse" />
          <p className="font-display text-sm font-semibold leading-snug text-white">
            Field experience combined with engineering discipline and clear data.
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-indigo-100/70">
            Tedwal Standard
          </span>
        </Wrapper>

        {/* Card 6: Green tinted job planning card */}
        <Wrapper
          key={`${prefix}-5`}
          {...cardProps(
            5,
            0.4,
            5.7,
            "group flex h-[205px] w-[190px] shrink-0 flex-col items-center justify-center rounded-[18px] bg-green-100 p-4 text-center shadow-xl shadow-indigo-900/20 ring-1 ring-white/80 transition-shadow hover:shadow-2xl lg:w-auto"
          )}
        >
          <Link href="/contact" className="flex flex-col items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1">
              <UploadCloud className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-sm font-bold text-indigo-900">
              Job planning
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-indigo-900/80">
              Share your well program and receive a plan.
            </p>
          </Link>
        </Wrapper>

        {/* Card 7: HSE first stat card */}
        <Wrapper
          key={`${prefix}-6`}
          {...cardProps(
            6,
            0.46,
            5.9,
            "group flex h-[205px] w-[190px] shrink-0 cursor-pointer flex-col justify-between rounded-[18px] bg-white p-4 text-left shadow-xl shadow-indigo-900/20 ring-1 ring-white/80 transition-shadow hover:shadow-2xl lg:w-auto"
          )}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-700 transition-transform duration-300 group-hover:scale-110">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-indigo-900">
              HSE first
            </p>
            <p className="mt-1 text-xs leading-relaxed text-indigo-900/75">
              Pre job checks and stop work authority on every site.
            </p>
          </div>
        </Wrapper>
      </>
    );
  }

  return (
    <div
      className="mt-10 lg:mt-12"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Mobile and tablet: continuous auto-scrolling + swipe/drag carousel */}
      <div
        ref={mobileTrackRef}
        onTouchStart={() => {
          isInteractingRef.current = true;
        }}
        onTouchEnd={() => {
          setTimeout(() => {
            isInteractingRef.current = false;
          }, 600);
        }}
        onPointerDown={onMobilePointerDown}
        onPointerMove={onMobilePointerMove}
        onPointerUp={onMobilePointerUp}
        onPointerCancel={onMobilePointerUp}
        className="flex select-none gap-3.5 overflow-x-auto overflow-y-hidden px-2 py-2 cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden"
      >
        {renderCards("m1", false)}
        {renderCards("m2", false)}
      </div>

      {/* Desktop: interactive 3D concave arc */}
      <div
        className="hidden lg:grid lg:grid-cols-7 lg:items-center lg:gap-2.5 lg:px-4"
        style={{ perspective: "1100px" }}
      >
        {renderCards("d", true)}
      </div>
    </div>
  );
}
