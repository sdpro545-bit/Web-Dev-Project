"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteData } from "@/data/site";
import { servicesData } from "@/data/services";

function FooterWireframe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let isVisible = true;
    let offset = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Quiet rising red trajectory line
      ctx.strokeStyle = "rgba(229,35,42,0.45)";
      ctx.lineWidth = 1.75;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 12) {
        const y =
          h * 0.72 -
          (x / Math.max(w, 1)) * h * 0.35 +
          Math.sin((x + offset) * 0.015) * 10;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (!prefersReducedMotion && isVisible) {
        offset += 0.6;
        animId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReducedMotion) {
          cancelAnimationFrame(animId);
          animId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(canvas);
    window.addEventListener("resize", resize);
    draw();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export function Footer() {
  return (
    <footer className="relative bg-[#1c1b1d] text-white overflow-hidden border-t border-white/10">
      <FooterWireframe />

      <div className="site-container relative z-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/brand/mip_logo_reversed.svg"
                alt="MIP Engineering Limited"
                width={38}
                height={48}
                className="h-11 w-auto"
              />
              <span className="font-display text-lg font-medium tracking-tight text-white">
                {siteData.companyName}
              </span>
            </Link>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              Oilfield engineering and wellbore services across drilling, completions, wireline, slickline, gyro surveys, coiled tubing, and pumping.
            </p>
            <div className="pt-2 text-sm text-white/80 space-y-1">
              <p className="font-medium text-white">Port Harcourt Base</p>
              <p className="text-white/70">{siteData.address}</p>
              {siteData.contactName && (
                <p className="text-white/70">Contact: {siteData.contactName}</p>
              )}
              {siteData.phone && (
                <p className="text-white/70">{siteData.phone}</p>
              )}
              {siteData.email && (
                <p className="text-white/70 break-all">{siteData.email}</p>
              )}
            </div>
          </div>

          {/* Company Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About MIP
                </Link>
              </li>
              <li>
                <Link href="/operations" className="hover:text-white transition-colors">
                  Operations
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-white transition-colors">
                  Safety
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
              Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-white/80">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-white/50">
          <p>
            &copy; {new Date().getFullYear()} {siteData.companyName}. All rights reserved.
          </p>
          <p>Port Harcourt, Rivers State, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
