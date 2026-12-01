import { Settings } from "lucide-react";
import { MARQUEE_ITEMS } from "@/data/services";

export function Marquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-wrap overflow-hidden border-y border-indigo-700/10 bg-white py-5">
      <div className="marquee-track items-center gap-10 pr-10">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-3 whitespace-nowrap text-indigo-900/75"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
              <Settings className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-xs font-medium uppercase tracking-[0.14em]">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
