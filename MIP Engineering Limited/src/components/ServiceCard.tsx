"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Settings } from "lucide-react";
import type { ServiceItem } from "@/data/services";

export default function ServiceCard({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    const sheen = sheenRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    if (sheen) {
      sheen.style.opacity = "1";
      sheen.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(251, 243, 230, 0.45), transparent 55%)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  return (
    <Link
      ref={cardRef}
      href={`/services/${service.slug}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-[24px] overflow-hidden bg-white border border-[#1C1B1D]/10 shadow-[var(--shadow-soft)] transition-all duration-300 flex flex-col justify-between active:scale-[0.98]"
    >
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
      />

      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1C1B1D]">
          <img
            src={service.image}
            alt={service.alt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="font-condensed text-xs font-bold uppercase tracking-[0.18em] text-[#C41C22]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <Settings
              size={16}
              strokeWidth={1.75}
              className="text-[#555356] transition-transform duration-300 group-hover:rotate-90 group-hover:text-[#E5232A]"
            />
          </div>

          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#1C1B1D] group-hover:text-[#C41C22] transition-colors mb-2">
            {service.title}
          </h3>
          <p className="text-sm text-[#555356] leading-relaxed">{service.shortDesc}</p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs font-semibold text-[#1C1B1D]">
        <span>View details</span>
        <span className="w-8 h-8 rounded-full bg-[#F6F4F1] group-hover:bg-[#E5232A] group-hover:text-white flex items-center justify-center transition-all duration-300 group-hover:translate-x-1">
          <ArrowUpRight size={15} strokeWidth={1.75} />
        </span>
      </div>
    </Link>
  );
}
