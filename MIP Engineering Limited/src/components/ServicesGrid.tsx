"use client";

import React from "react";
import Link from "next/link";
import { servicesData } from "@/data/services";
import ServiceCard from "./ServiceCard";

export default function ServicesGrid() {
  return (
    <section className="py-20 sm:py-28 bg-[#F6F4F1]">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#C41C22] block mb-2">
              Field Services
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-tight text-[#1C1B1D] leading-tight">
              What our teams do
            </h2>
            <p className="text-sm sm:text-base text-[#555356] mt-3 leading-relaxed">
              One partner for the work that takes a well from the first plan to steady production.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-[#1C1B1D] hover:bg-[#E5232A] text-white text-sm font-semibold transition-colors self-start md:self-end"
          >
            All Services
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((srv, idx) => (
            <ServiceCard key={srv.slug} service={srv} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
