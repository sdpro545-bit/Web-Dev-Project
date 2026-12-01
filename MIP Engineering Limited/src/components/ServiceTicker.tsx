"use client";

import React from "react";
import { Settings } from "lucide-react";
import { servicesData } from "@/data/services";

export default function ServiceTicker() {
  const items = [...servicesData, ...servicesData];

  return (
    <section
      aria-label="Core engineering services"
      className="ticker-wrap py-5 border-y border-[#1C1B1D]/10 bg-white/75 backdrop-blur-md overflow-hidden select-none"
    >
      <div className="flex w-max animate-ticker items-center gap-10">
        {items.map((service, idx) => (
          <div key={`${service.slug}-${idx}`} className="flex items-center gap-3.5 whitespace-nowrap">
            <Settings size={15} strokeWidth={1.75} className="text-[#E5232A] flex-shrink-0" />
            <span className="font-condensed text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-[#1C1B1D]">
              {service.title}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
