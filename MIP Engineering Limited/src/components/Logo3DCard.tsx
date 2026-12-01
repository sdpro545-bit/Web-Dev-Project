"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

function ExtrudedMipMark({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const [shapesData, setShapesData] = useState<Array<{ shapes: THREE.Shape[]; color: string }>>([]);

  useEffect(() => {
    const loader = new SVGLoader();
    loader.load("/brand/mip_logo.svg", (data) => {
      const items: Array<{ shapes: THREE.Shape[]; color: string }> = [];
      for (const path of data.paths) {
        const userData = path.userData as { style?: { fill?: string } } | undefined;
        const fillColor = userData?.style?.fill || "#e92328";
        const shapes = SVGLoader.createShapes(path);
        items.push({ shapes, color: fillColor });
      }
      setShapesData(items);
    });
  }, []);

  const extrudeSettings = useMemo(
    () => ({
      depth: 110,
      bevelEnabled: true,
      bevelThickness: 22,
      bevelSize: 16,
      bevelSegments: 3,
      curveSegments: 8,
    }),
    []
  );

  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.getElapsedTime();
    const targetRotY = Math.sin(t * 0.45) * 0.22 + pointer.current.x * 0.25;
    const targetRotX = -pointer.current.y * 0.18;
    g.rotation.y += (targetRotY - g.rotation.y) * 0.06;
    g.rotation.x += (targetRotX - g.rotation.x) * 0.06;
  });

  if (shapesData.length === 0) return null;

  return (
    <group ref={groupRef} scale={[0.0014, -0.0014, 0.0014]} position={[-1.1, 1.4, -0.08]}>
      {shapesData.map((item, idx) => (
        <mesh key={idx} castShadow receiveShadow>
          <extrudeGeometry args={[item.shapes, extrudeSettings]} />
          <meshPhysicalMaterial
            color={item.color.toLowerCase() === "#545354" ? "#555356" : "#E5232A"}
            roughness={0.28}
            metalness={0.18}
            clearcoat={0.75}
            clearcoatRoughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Logo3DCard({ onOpenModal }: { onOpenModal: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [canRender3D, setCanRender3D] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const lowMem = typeof nav.deviceMemory === "number" && nav.deviceMemory < 4;
    const saveData = Boolean(nav.connection?.saveData);
    const smallScreen = window.innerWidth < 640;

    if (prefersReduced || lowMem || saveData || smallScreen) {
      setCanRender3D(false);
      return;
    }

    try {
      const testCanvas = document.createElement("canvas");
      const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      setCanRender3D(Boolean(gl));
    } catch {
      setCanRender3D(false);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => setIsVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="group relative w-[200px] sm:w-[270px] rounded-[24px] p-2.5 bg-white/55 backdrop-blur-2xl border border-white/75 shadow-[0_12px_40px_rgba(28,27,29,0.12)] transition-transform duration-500 hover:-translate-y-1"
    >
      <button
        type="button"
        onClick={onOpenModal}
        aria-label="Watch how we work"
        className="w-full text-left focus:outline-none"
      >
        <div
          aria-hidden="true"
          className="relative w-full aspect-[16/10] rounded-[16px] overflow-hidden bg-gradient-to-br from-[#FBF3E6] via-[#F6F4F1] to-[#E9E4DC] flex items-center justify-center"
        >
          {canRender3D && isVisible ? (
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0, 4.2], fov: 38 }}
              gl={{ antialias: true, alpha: true }}
            >
              <ambientLight intensity={1.1} color="#FBF3E6" />
              <directionalLight position={[4, 6, 5]} intensity={1.6} color="#FFFFFF" />
              <directionalLight position={[-4, -2, 3]} intensity={0.6} color="#E5232A" />
              <Suspense fallback={null}>
                <ExtrudedMipMark pointer={pointerRef} />
              </Suspense>
            </Canvas>
          ) : (
            <img
              src="/brand/mip_logo.svg"
              alt=""
              className="h-20 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
            />
          )}

          {/* Play Control Overlay */}
          <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="w-11 h-11 rounded-full bg-white/85 backdrop-blur-md shadow-md flex items-center justify-center text-[#1C1B1D] transition-transform duration-300 group-hover:scale-110">
              <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
                <path d="M1 1.5v13l11.5-6.5L1 1.5z" />
              </svg>
            </span>
          </span>
        </div>

        <div className="pt-2.5 px-1 flex items-center justify-between text-xs font-medium text-[#1C1B1D]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E5232A]" />
            Watch how we work
          </span>
          <span className="text-[11px] font-condensed uppercase tracking-wider text-[#555356]">
            Overview
          </span>
        </div>
      </button>
    </div>
  );
}
