"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";

/**
 * Discreet copyright label: triple-tap within 900ms opens /admin.
 */
export function FooterCopyright({ year }: { year: number }) {
  const router = useRouter();
  const clicksRef = useRef<{ count: number; timer: ReturnType<typeof setTimeout> | null }>({
    count: 0,
    timer: null,
  });

  const handleTap = () => {
    clicksRef.current.count += 1;
    if (clicksRef.current.timer) clearTimeout(clicksRef.current.timer);
    if (clicksRef.current.count >= 3) {
      clicksRef.current.count = 0;
      router.push("/admin");
      return;
    }
    clicksRef.current.timer = setTimeout(() => {
      clicksRef.current.count = 0;
    }, 900);
  };

  return (
    <p onClick={handleTap} className="select-none cursor-default">
      © {year} BR Code. All rights reserved.
    </p>
  );
}
