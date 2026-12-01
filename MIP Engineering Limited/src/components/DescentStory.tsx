"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/site";

export default function DescentStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const wellTrackRef = useRef<HTMLDivElement>(null);
  const prevIdxRef = useRef(0);
  const [activeStation, setActiveStation] = useState(0);
  const [isStaticStack, setIsStaticStack] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isNarrow = window.innerWidth < 768;

    if (prefersReduced || isNarrow) {
      setIsStaticStack(true);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const line = progressLineRef.current;
    const track = wellTrackRef.current;
    if (!section || !line || !track) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
        onUpdate: (self) => {
          const p = self.progress;
          line.style.transform = `scaleY(${p})`;
          track.style.transform = `translate3d(0, ${-p * 44}%, 0)`;
          const idx = Math.min(
            siteData.descentStations.length - 1,
            Math.floor(p * siteData.descentStations.length)
          );
          if (idx !== prevIdxRef.current) {
            prevIdxRef.current = idx;
            setActiveStation(idx);
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  if (isStaticStack) {
    return (
      <section className="py-16 sm:py-24 bg-[#1C1B1D] text-white">
        <div className="site-container">
          <div className="mb-10">
            <span className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#E5232A] block mb-2">
              Wellbore Sequence
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Follow the well down
            </h2>
            <p className="text-xs text-white/60 mt-2">Illustration, not to engineering scale.</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {siteData.descentStations.map((st) => (
              <div
                key={st.step}
                className="rounded-[20px] p-6 bg-white/5 border border-white/10"
              >
                <span className="font-condensed text-sm font-bold tracking-widest text-[#E5232A] block mb-1">
                  {st.step}
                </span>
                <h3 className="font-display text-xl font-semibold text-white mb-1.5">
                  {st.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">{st.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Follow the well down"
      className="relative h-[240vh] bg-[#1C1B1D] text-white"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-60" />

        <div className="site-container w-full grid grid-cols-12 gap-8 lg:gap-14 items-center relative z-10">
          {/* Left Column: Stylized Layered Well Cross-Section + Progress Line */}
          <div className="col-span-5 flex items-center gap-6">
            {/* Vertical Red Progress Bar */}
            <div className="w-[3px] h-[380px] bg-white/15 rounded-full overflow-hidden flex-shrink-0">
              <div
                ref={progressLineRef}
                className="w-full h-full bg-[#E5232A] origin-top"
                style={{ transform: "scaleY(0)" }}
              />
            </div>

            {/* Stylized Vertical Wellbore Tube */}
            <div className="relative w-full h-[380px] rounded-[28px] bg-gradient-to-b from-[#2A282B] via-[#1C1B1D] to-[#121113] border border-white/10 overflow-hidden flex justify-center">
              {/* Earth formation horizontal bands */}
              <div
                ref={wellTrackRef}
                className="absolute inset-x-0 top-0 h-[180%] flex flex-col justify-between py-6 opacity-35"
              >
                <div className="h-16 bg-[#FBF3E6]/10 border-y border-white/10" />
                <div className="h-20 bg-[#555356]/25 border-y border-white/10" />
                <div className="h-24 bg-[#E5232A]/15 border-y border-[#E5232A]/25" />
                <div className="h-20 bg-[#555356]/25 border-y border-white/10" />
                <div className="h-24 bg-[#FBF3E6]/10 border-y border-white/10" />
              </div>

              {/* Central Casing Pipe & Rings */}
              <div className="relative z-10 w-20 h-full border-x-2 border-white/30 bg-gradient-to-r from-white/5 via-white/15 to-white/5 flex flex-col justify-evenly items-center">
                {siteData.descentStations.map((st, idx) => (
                  <div
                    key={st.step}
                    className={`w-28 h-4 rounded-full border transition-all duration-300 ${
                      activeStation === idx
                        ? "bg-[#E5232A] border-[#FDE8E9] shadow-[0_0_24px_rgba(229,35,42,0.65)] scale-110"
                        : "bg-[#2C2A2D] border-white/25"
                    }`}
                  />
                ))}
              </div>

              <span className="absolute bottom-3 right-4 text-[11px] text-white/55">
                Illustration, not to engineering scale.
              </span>
            </div>
          </div>

          {/* Right Column: Station Heading & Active Card */}
          <div className="col-span-7 space-y-6">
            <div>
              <span className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#E5232A] block mb-2">
                Wellbore Sequence
              </span>
              <h2 className="font-display text-4xl lg:text-[52px] font-semibold tracking-tight text-white leading-tight">
                Follow the well down
              </h2>
            </div>

            <div className="space-y-3">
              {siteData.descentStations.map((st, idx) => {
                const isActive = activeStation === idx;
                return (
                  <div
                    key={st.step}
                    className={`rounded-[20px] p-5 border transition-all duration-300 ${
                      isActive
                        ? "bg-white text-[#1C1B1D] border-white shadow-xl translate-x-2"
                        : "bg-white/[0.04] text-white/65 border-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-condensed text-lg font-bold tracking-wider ${
                          isActive ? "text-[#C41C22]" : "text-white/40"
                        }`}
                      >
                        {st.step}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold leading-snug">
                          {st.title}
                        </h3>
                        <p
                          className={`text-sm mt-0.5 ${
                            isActive ? "text-[#555356]" : "text-white/55"
                          }`}
                        >
                          {st.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
