"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { siteData } from "@/data/site";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
}

export default function MobileMenu({ isOpen, onClose, currentPath }: MobileMenuProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const allLinks = [...siteData.pillNavLinks, ...siteData.rightNavLinks];

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-[90] bg-[#1C1B1D] text-white flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
    >
      <div className="flex items-center justify-between">
        <span className="font-condensed text-sm font-bold tracking-[0.2em] uppercase text-white/70">
          Menu
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
        >
          <X size={20} strokeWidth={1.75} />
        </button>
      </div>

      <nav className="my-auto py-8 flex flex-col gap-3" aria-label="Mobile Links">
        {allLinks.map((link) => {
          const isActive =
            link.href === "/" ? currentPath === "/" : currentPath.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`font-display text-3xl sm:text-4xl font-semibold tracking-tight py-1.5 transition-colors ${
                isActive ? "text-[#E5232A]" : "text-white hover:text-[#E5232A]"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div>
        <Link
          href="/contact"
          onClick={onClose}
          className="w-full h-13 rounded-full bg-[#E5232A] hover:bg-[#B3151B] text-white font-semibold text-sm flex items-center justify-center transition-colors"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
