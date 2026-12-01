"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CircleDot,
  Compass,
  Drill,
  Gauge,
  Layers,
  TrendingUp,
  Wrench,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

const ICONS = {
  Drill,
  Layers,
  Activity,
  Wrench,
  Compass,
  CircleDot,
  Gauge,
  TrendingUp,
} as const;

export function ServiceCard({ service }: { service: ServiceItem }) {
  const Icon = ICONS[service.iconName];
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -6, scale: 1.015 }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="h-full"
    >
      <Link
        href={`/services/${service.slug}`}
        className="group flex h-full flex-col justify-between overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-indigo-700/10 transition-shadow duration-300 hover:shadow-xl hover:shadow-indigo-900/10"
      >
        <div>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-indigo-900">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/45 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-indigo-700 shadow-sm transition-transform duration-300 group-hover:rotate-90 group-hover:bg-green-100 group-hover:text-green-700">
              <Icon className="h-5 w-5" />
            </div>
          </div>

          <div className="p-6 pb-0">
            <h3 className="font-display text-xl font-bold tracking-tight text-indigo-900">
              {service.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
              {service.summary}
            </p>
          </div>
        </div>

        <div className="mt-5 inline-flex items-center gap-2 px-6 pb-6 font-mono text-xs font-medium uppercase tracking-[0.1em] text-green-700">
          <span>Learn more</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
        </div>
      </Link>
    </motion.div>
  );
}
