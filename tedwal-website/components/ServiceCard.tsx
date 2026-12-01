import Link from "next/link";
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

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col justify-between rounded-[24px] bg-white p-7 shadow-sm ring-1 ring-indigo-700/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-indigo-900/10"
    >
      <div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 transition-transform duration-300 group-hover:rotate-90 group-hover:bg-green-100 group-hover:text-green-700">
          <Icon className="h-5 w-5" />
        </div>

        <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-indigo-900">
          {service.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
          {service.summary}
        </p>
      </div>

      <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-green-700">
        <span>Learn more</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
      </div>
    </Link>
  );
}
