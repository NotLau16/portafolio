"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

const STRIP_ITEMS = [
  { src: "/proyecto-terrano-v2.png", label: "Terrano Group", place: "Salta" },
  { src: "/proyecto-barberia-v2.png", label: "Gomez Barber", place: "Córdoba" },
  { src: "/proyecto-chidos.png", label: "Chido's Street Food", place: "Salta" },
  { src: "/proyecto-roma.png", label: "Roma Sandwich", place: "Córdoba" },
  { src: "/proyecto-kiosco-luz.png", label: "Kiosco de Luz", place: "Multi-local" },
  { src: "/proyecto-lo-de-paez.png", label: "Lo de Paez", place: "Córdoba" },
];

export default function TiltedShowcase() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown) return;
    const el = scrollerRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.25;
    if (Math.abs(x - dragState.current.startX) > 6) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    if (!dragState.current.isDown) return;
    dragState.current.isDown = false;
    setIsDragging(false);
  };

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const delta = direction === "right" ? 360 : -360;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="py-8 sm:py-12">
      {/* Barra superior de control sutil */}
      <div className="mx-auto mb-3 flex w-full max-w-6xl items-center justify-between px-6 sm:px-8">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
          Deslizá o arrastrá · 06 proyectos
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            aria-label="Mover proyectos a la izquierda"
            className="flex size-8 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0B0D10] transition hover:border-[#0B0D10] hover:bg-[#0B0D10] hover:text-white"
          >
            <ArrowLeft className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            aria-label="Mover proyectos a la derecha"
            className="flex size-8 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0B0D10] transition hover:border-[#0B0D10] hover:bg-[#0B0D10] hover:text-white"
          >
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Carril horizontal arrastrable con cursor o dedos */}
      <div
        ref={scrollerRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`no-scrollbar flex select-none gap-6 overflow-x-auto px-6 py-5 sm:px-12 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {STRIP_ITEMS.map((item, i) => (
          <a
            key={item.label}
            href="#proyectos"
            draggable={false}
            onClick={(e) => {
              if (dragState.current.moved) {
                e.preventDefault();
                dragState.current.moved = false;
              }
            }}
            className={`group relative aspect-[16/10] w-72 shrink-0 overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-md transition duration-300 hover:rotate-0 hover:-translate-y-1 hover:shadow-xl sm:w-88 ${
              i % 2 === 0 ? "-rotate-1" : "rotate-1"
            }`}
          >
            <Image
              src={item.src}
              alt={item.label}
              fill
              draggable={false}
              className="pointer-events-none object-cover object-top transition duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 py-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                {item.label}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#F97316]">
                {item.place}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
