"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const STRIP_ITEMS = [
  { src: "/proyecto-terrano-v2.png", label: "Terrano Group" },
  { src: "/proyecto-barberia-v2.png", label: "Gomez Barber" },
  { src: "/proyecto-chidos.png", label: "Chido's Street Food" },
  { src: "/proyecto-roma.png", label: "Roma Sandwich" },
  { src: "/proyecto-kiosco-luz.png", label: "Kiosco de Luz" },
  { src: "/proyecto-lo-de-paez.png", label: "Lo de Paez" },
];

export default function TiltedShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const clamped = Math.max(0, Math.min(1, progress));
        setShift((clamped - 0.5) * 90);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div ref={sectionRef} className="overflow-hidden py-12 sm:py-16">
      <div
        className="flex gap-5 px-4 will-change-transform"
        style={{
          transform: `translate3d(${shift}px, 0, 0) rotate(-1.5deg)`,
        }}
      >
        {STRIP_ITEMS.map((item) => (
          <a
            key={item.label}
            href="#proyectos"
            className="group relative aspect-[16/10] w-64 shrink-0 overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-80"
          >
            <Image
              src={item.src}
              alt={item.label}
              fill
              className="object-cover object-top transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 py-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                {item.label}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
