"use client";

import React from "react";
import { ShieldCheck, FileText, BarChart3 } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export default function AboutStatement() {
  return (
    <section className="py-20 sm:py-28 lg:py-36 bg-[#F6F4F1]">
      <div className="site-container">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <span className="inline-block font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#C41C22] mb-5">
              Built for Energy Operations
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display font-medium tracking-[-0.03em] text-[28px] sm:text-[42px] lg:text-[54px] leading-[1.15] text-[#1C1B1D]">
              MIP is a Port Harcourt engineering company focused on safer{" "}
              <span className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FDE8E9] text-[#C41C22] align-middle mx-1">
                <ShieldCheck size={20} strokeWidth={1.75} />
              </span>{" "}
              field work, clearer planning{" "}
              <span className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white border border-[#1C1B1D]/10 text-[#1C1B1D] align-middle mx-1 shadow-xs">
                <FileText size={20} strokeWidth={1.75} />
              </span>{" "}
              and results{" "}
              <span className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#1C1B1D] text-white align-middle mx-1">
                <BarChart3 size={20} strokeWidth={1.75} />
              </span>{" "}
              that operators can check.
            </h2>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
