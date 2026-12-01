"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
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
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 80);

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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0, y: "-4%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-4%" }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[90] bg-[#1C1B1D] text-white flex flex-col justify-between p-6 sm:p-10 overflow-y-auto font-sans"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-white/70">
              Menu
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#E5232A] text-white flex items-center justify-center transition-colors duration-200"
            >
              <X size={20} strokeWidth={1.75} />
            </button>
          </div>

          <nav className="my-auto py-8 flex flex-col gap-3" aria-label="Mobile Links">
            {allLinks.map((link, idx) => {
              const isActive =
                link.href === "/" ? currentPath === "/" : currentPath.startsWith(link.href);
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.05 + idx * 0.035,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`block font-sans text-3xl sm:text-4xl font-semibold tracking-tight py-1.5 transition-colors duration-200 ${
                      isActive ? "text-[#E5232A]" : "text-white hover:text-[#E5232A]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <div>
            <Link
              href="/contact"
              onClick={onClose}
              className="w-full h-14 rounded-full bg-[#E5232A] hover:bg-[#B3151B] text-white font-semibold text-sm flex items-center justify-center transition-colors duration-200"
            >
              Contact us
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
