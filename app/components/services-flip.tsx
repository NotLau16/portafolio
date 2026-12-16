"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Lock,
  Radio,
  Wifi,
  X,
} from "lucide-react";

interface ServiceItem {
  id: string;
  num: string;
  shortTitle: string;
  title: string;
  summary: string;
  billing: string;
  bgImage: string;
  details: string[];
  previewType: "web" | "stock" | "security" | "nfc";
}

const servicesData: ServiceItem[] = [
  {
    id: "web",
    num: "01",
    shortTitle: "Webs & Landings",
    title: "Webs & Landings de Alto Rendimiento",
    summary:
      "Sitios rápidos pensados para convertir visitas de Google e Instagram en consultas reales por WhatsApp.",
    billing: "Plan SaaS · Hosting, SSL y cambios incluidos",
    bgImage: "/proyecto-terrano-v2.png",
    details: [
      "Carga en milisegundos para no perder tráfico pago",
      "SEO técnico listo para posicionarte en búsquedas locales",
      "Actualizaciones, mantenimiento y soporte incluidos mes a mes",
    ],
    previewType: "web",
  },
  {
    id: "stock",
    num: "02",
    shortTitle: "Catálogos & Stock",
    title: "Catálogos Online con Control de Stock",
    summary:
      "Mostrá tus productos disponibles en tiempo real con pedidos a WhatsApp y descuento automático de inventario.",
    billing: "Plan SaaS · Sistema siempre sincronizado",
    bgImage: "/proyecto-lo-de-paez.png",
    details: [
      "Tu cliente ve solo lo que tenés en stock",
      "Descuento automático y alertas cuando toca reponer",
      "Evolución continua del sistema sin pagar desarrollos extra",
    ],
    previewType: "stock",
  },
  {
    id: "security",
    num: "03",
    shortTitle: "Redes & Seguridad",
    title: "Infraestructura IT & Ciberseguridad",
    summary:
      "Redes Wi-Fi estables, segmentadas y equipos protegidos para que la operación de tu local nunca se frene.",
    billing: "Plan SaaS · Monitoreo y soporte continuo",
    bgImage: "/hero-bg.png",
    details: [
      "Red de clientes aislada de tus cajas y sistemas",
      "Hardening de accesos y copias de seguridad automáticas",
      "Soporte preventivo ante fallas o cambios en el local",
    ],
    previewType: "security",
  },
  {
    id: "nfc",
    num: "04",
    shortTitle: "Etiquetas NFC",
    title: "Experiencia Física con Etiquetas NFC",
    summary:
      "Conectá mesas o mostradores a tu menú, Wi-Fi o reseñas de Google con solo acercar el celular.",
    billing: "Plan SaaS · Enlaces y métricas administradas",
    bgImage: "/proyecto-barberia-v2.png",
    details: [
      "Funciona al instante en iOS y Android sin apps",
      "Cambiamos el destino cuando quieras sin reimprimir nada",
      "Ideal para bares, estudios, clínicas y comercios",
    ],
    previewType: "nfc",
  },
];

function ServicePreview({ type }: { type: ServiceItem["previewType"] }) {
  const [stockCount, setStockCount] = useState(3);
  const [nfcTapped, setNfcTapped] = useState(false);

  if (type === "web") {
    return (
      <div className="rounded-xl border border-white/15 bg-[#121316]/90 p-4 font-mono text-xs backdrop-blur-sm">
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span>VELOCIDAD & CONVERSIÓN</span>
          <span className="text-emerald-400">0.18s</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-[#090A0C] py-2.5">
            <p className="text-sm font-bold text-[#F97316]">100</p>
            <p className="text-[10px] text-zinc-500">SPEED</p>
          </div>
          <div className="rounded-lg bg-[#090A0C] py-2.5">
            <p className="text-sm font-bold text-[#F97316]">100</p>
            <p className="text-[10px] text-zinc-500">SEO</p>
          </div>
          <div className="rounded-lg bg-[#090A0C] py-2.5">
            <p className="text-sm font-bold text-emerald-400">24/7</p>
            <p className="text-[10px] text-zinc-500">ONLINE</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === "stock") {
    return (
      <div className="rounded-xl border border-white/15 bg-[#121316]/90 p-4 font-mono text-xs backdrop-blur-sm">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-zinc-400">INVENTARIO EN VIVO</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setStockCount((c) => (c > 0 ? c - 1 : 5));
            }}
            className="rounded-full border border-[#EA580C]/50 bg-[#EA580C]/20 px-3 py-1 text-[10px] font-semibold text-[#F97316] transition hover:bg-[#EA580C] hover:text-white"
          >
            {stockCount > 0 ? "Simular venta" : "Reponer"}
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-[#090A0C] px-3.5 py-2.5">
          <span className="text-zinc-300">Zapatillas Urban</span>
          <span className={stockCount <= 2 ? "text-amber-400" : "text-emerald-400"}>
            {stockCount} unid.{stockCount <= 2 ? " · Reponer" : ""}
          </span>
        </div>
      </div>
    );
  }

  if (type === "security") {
    return (
      <div className="rounded-xl border border-white/15 bg-[#121316]/90 p-4 font-mono text-xs backdrop-blur-sm">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-zinc-400">RED DEL COMERCIO</span>
          <span className="text-emerald-400">BLINDADA</span>
        </div>
        <div className="mt-3 space-y-2 text-[11px] text-zinc-300">
          <div className="flex items-center justify-between rounded-lg bg-[#090A0C] px-3 py-2">
            <span className="flex items-center gap-2">
              <Wifi className="size-3.5 text-[#F97316]" /> Red Clientes / Caja
            </span>
            <span className="text-emerald-400">Aislada</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#090A0C] px-3 py-2">
            <span className="flex items-center gap-2">
              <Lock className="size-3.5 text-[#F97316]" /> Backups & Firewall
            </span>
            <span className="text-emerald-400">Activos</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/15 bg-[#121316]/90 p-4 font-mono text-xs backdrop-blur-sm">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-zinc-400">MOSTRADOR NFC</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setNfcTapped((v) => !v);
          }}
          className="rounded-full border border-[#EA580C]/50 bg-[#EA580C]/20 px-3 py-1 text-[10px] font-semibold text-[#F97316] transition hover:bg-[#EA580C] hover:text-white"
        >
          {nfcTapped ? "Reiniciar" : "Probar toque"}
        </button>
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-lg bg-[#090A0C] px-3.5 py-2.5">
        <Radio className={`size-4 ${nfcTapped ? "text-emerald-400" : "text-[#F97316]"}`} />
        <span className="text-zinc-200">
          {nfcTapped ? "Menú / Reseñas abiertas en 1 segundo" : "Acercá el celular a la tarjeta"}
        </span>
      </div>
    </div>
  );
}

export default function ServicesFlip() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const toggleService = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      {/* Lista full-width estilo cinematográfico con fondo revelado */}
      <div className="mt-12 divide-y divide-white/15 border-y border-white/15">
        {servicesData.map((service) => {
          const isOpen = service.id === activeId;

          return (
            <div
              key={service.id}
              className={`group relative overflow-hidden transition-colors duration-500 ${
                isOpen ? "service-active bg-[#121317]" : "hover:bg-[#101114]"
              }`}
            >
              {/* Fondo fotográfico revelado al pasar el cursor o abrir */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                  isOpen ? "opacity-25" : "opacity-0 group-hover:opacity-20"
                }`}
              >
                <Image
                  src={service.bgImage}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#090A0C] via-[#090A0C]/80 to-[#090A0C]/90" />
              </div>

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleService(service.id)}
                className="relative z-10 grid w-full items-center gap-6 px-4 py-8 text-left sm:px-6 sm:py-10 lg:grid-cols-[1.05fr_1.4fr_auto]"
              >
                {/* Columna izquierda: Badge circular + descripción */}
                <div className="flex items-start gap-4">
                  <span
                    className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold transition ${
                      isOpen
                        ? "border-[#F97316] bg-[#F97316] text-[#090A0C]"
                        : "border-white/25 text-zinc-300 group-hover:border-[#F97316] group-hover:text-[#F97316]"
                    }`}
                  >
                    {service.num}
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#F97316]">
                      {service.billing}
                    </p>
                    <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-zinc-400 group-hover:text-zinc-300">
                      {service.summary}
                    </p>
                  </div>
                </div>

                {/* Columna central: Título gigante outline -> sólido al hover/activo */}
                <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.4rem] text-outline-service">
                  {service.shortTitle}
                </h3>

                {/* Columna derecha: Flecha o Cerrar */}
                <div className="flex justify-end">
                  <span
                    className={`flex size-11 items-center justify-center rounded-full border transition duration-300 ${
                      isOpen
                        ? "border-white/30 bg-white text-[#090A0C]"
                        : "border-white/20 text-zinc-400 group-hover:border-[#F97316] group-hover:bg-[#F97316] group-hover:text-white"
                    }`}
                  >
                    {isOpen ? <X className="size-4" /> : <ArrowRight className="size-4" />}
                  </span>
                </div>
              </button>

              {/* Contenido desplegado (se puede abrir y cerrar libremente) */}
              {isOpen && (
                <div className="relative z-10 border-t border-white/10 px-4 pb-9 pt-7 sm:px-6">
                  <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <h4 className="font-display text-xl font-bold text-white">
                          {service.title}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setActiveId(null)}
                          className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-zinc-300 transition hover:border-white/40 hover:text-white"
                        >
                          <X className="size-3" />
                          Cerrar
                        </button>
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {service.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2.5 text-sm text-zinc-200">
                            <Check className="mt-0.5 size-4 shrink-0 text-[#F97316]" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <ServicePreview type={service.previewType} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Sub-banda inferior oscura estilo "Support Beyond Buying and Selling" */}
      <div className="mt-16 grid items-center gap-8 pt-4 md:grid-cols-[1.1fr_1fr]">
        <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Acompañamiento más allá del lanzamiento.
        </h3>
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Tu negocio no se queda quieto — nosotros tampoco. Actualizaciones, seguridad, backups y
            cambios mes a mes incluidos.
          </p>
          <a
            href="https://wa.me/5493875094662?text=Hola%20Lautaro%2C%20quiero%20consultar%20por%20un%20plan%20SaaS"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-[#090A0C] transition hover:bg-[#F97316] hover:text-white"
          >
            <span>Hablemos</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
