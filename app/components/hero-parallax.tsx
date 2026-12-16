"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

const QUOTE_URL =
  "https://wa.me/5493875094662?text=Hola%20Lautaro%2C%20quiero%20consultar%20por%20un%20plan%20SaaS";

export function FloatingHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    ["Propuesta", "#propuesta"],
    ["Servicios", "#servicios"],
    ["Proyectos", "#proyectos"],
    ["Tarjetas", "#tarjetas"],
    ["Contacto", "#contacto"],
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#090A0C]/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6 sm:px-8">
        <a href="#inicio" className="flex items-center gap-2.5">
          <Image
            src="/logo-stl-v2.png"
            alt="Logo STL"
            width={34}
            height={34}
            className="size-8 rounded-lg object-cover"
          />
          <span className="font-display text-base font-extrabold tracking-tight text-white">
            STL
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-300 md:flex">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-white">
              {label}
            </a>
          ))}
        </nav>

        <a
          href={QUOTE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#090A0C] transition hover:bg-[#F97316] hover:text-white"
        >
          <span>Cotizar</span>
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      <nav className="flex items-center gap-5 overflow-x-auto border-t border-white/10 bg-[#090A0C]/80 px-6 py-2 text-xs font-medium text-zinc-300 backdrop-blur-md md:hidden">
        {navItems.map(([label, href]) => (
          <a key={href} href={href} className="shrink-0 transition hover:text-[#F97316]">
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default function HeroParallax() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 900));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const bgShift = scrollY * 0.28;
  const outlineShift = scrollY * 0.42;
  const fgShift = scrollY * 0.14;
  const fgOpacity = Math.max(0, 1 - scrollY / 580);

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#090A0C] pt-28 text-white"
    >
      {/* Capa 1: Fondo atmosférico con parallax + zoom lento */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{ transform: `translate3d(0, ${bgShift}px, 0)` }}
      >
        <div className="animate-hero-zoom relative h-full w-full">
          <Image
            src="/hero-bg.png"
            alt=""
            fill
            priority
            className="object-cover opacity-35"
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_20%,rgba(249,115,22,0.16),transparent_65%)]" />
        <div className="bg-studio-grid absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090A0C]/60 via-[#090A0C]/45 to-[#090A0C]" />
      </div>

      {/* Capa 2: Tipografía outline gigante detrás del contenido (efecto profundidad TikTok) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-20 z-10 flex select-none flex-col items-center justify-center overflow-hidden text-center sm:bottom-16"
        style={{ transform: `translate3d(0, -${outlineShift * 0.35}px, 0)` }}
      >
        <span className="font-display text-[26vw] font-extrabold leading-[0.82] tracking-tighter text-outline-hero sm:text-[20vw] lg:text-[17vw]">
          &lt;STL&gt;
        </span>
        <span className="font-display text-[11vw] font-bold uppercase tracking-[0.18em] text-outline-hero sm:text-[7vw]">
          SOLUCIONES
        </span>
      </div>

      {/* Capa 3: Contenido principal centrado con fade suave al scrollear */}
      <div
        className="relative z-20 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-28 pt-10 text-center sm:px-8"
        style={{
          transform: `translate3d(0, ${fgShift}px, 0)`,
          opacity: fgOpacity,
        }}
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-300 backdrop-blur-sm">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-[#EA580C]" />
          </span>
          <span>Lautaro Sánchez · Desarrollo Web & IT</span>
        </div>

        <h1 className="mt-8 max-w-4xl font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
          Tecnología que hace vender más a tu negocio,{" "}
          <span className="text-[#F97316]">sin complicaciones técnicas.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          Webs rápidas, catálogos con control de stock y redes comerciales bajo{" "}
          <strong className="font-semibold text-white">modelo SaaS</strong>: un abono mensual con
          hosting, seguridad, soporte y mejoras continuas incluidas.
        </p>

        <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
          <a
            href={QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EA580C] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#EA580C]/25 transition hover:-translate-y-0.5 hover:bg-[#D94E08]"
          >
            <span>Hablemos de tu negocio</span>
            <ArrowUpRight className="size-4" />
          </a>
          <a
            href="#proyectos"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
          >
            <span>Ver proyectos</span>
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>

      {/* Capa 4: Máscara de transición atmosférica hacia la sección clara */}
      <div className="relative z-20 flex flex-col items-center">
        <a
          href="#propuesta"
          className="mb-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400 transition hover:text-white"
        >
          <span>Explorar</span>
          <ArrowDown className="size-3.5 animate-bounce text-[#F97316]" />
        </a>

        <div className="relative h-14 w-full overflow-hidden sm:h-20">
          <div className="absolute inset-x-0 bottom-0 h-full rounded-t-[100%] bg-[#EDF1F5] shadow-[0_-25px_60px_rgba(237,241,245,0.2)]" />
        </div>
      </div>
    </section>
  );
}
