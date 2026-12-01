"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PILLARS = ["Collaboration", "Inclusion", "Transparency"];

export function SafetyBand() {
  return (
    <section className="px-3 sm:px-5">
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[28px] bg-indigo-900 text-white dark-grain">
        <div className="grid items-center gap-10 p-7 sm:p-12 lg:grid-cols-12 lg:p-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-400">
              SAFETY AND PEOPLE
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Safety is how we start every job
            </h2>
            <p className="mt-5 text-base leading-relaxed text-indigo-100/85">
              Strong operations begin with strong habits. We train our teams, inspect our equipment and encourage everyone on site to stop work when something looks wrong. A caring culture protects people, assets and the environment around every site.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-indigo-100"
                >
                  {pillar}
                </span>
              ))}
            </div>

            <div className="mt-9">
              <Link
                href="/safety"
                className="group inline-flex items-center gap-3 rounded-full bg-green-500 py-2.5 pl-6 pr-2.5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-white transition-all hover:bg-green-400 hover:text-indigo-900"
              >
                <span>Read our safety approach</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-900 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative aspect-[16/10] overflow-hidden rounded-[20px] ring-1 ring-white/15 lg:col-span-6"
          >
            <Image
              src="/images/safety_briefing.jpg"
              alt="Nigerian field crew members listening to a supervisor during a morning safety briefing"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
