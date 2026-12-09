"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  Globe,
  Lock,
  PackageSearch,
  Radio,
  ShieldCheck,
  Smartphone,
  Wifi,
  X,
  type LucideIcon,
} from "lucide-react";

interface ServiceItem {
  id: string;
  num: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  billing: string;
  details: string[];
  previewType: "web" | "stock" | "security" | "nfc";
}

const servicesData: ServiceItem[] = [
  {
    id: "web",
    num: "01",
    icon: Globe,
    title: "Webs & Landings de Alto Rendimiento",
    summary:
      "Sitios rápidos pensados para convertir visitas de Google e Instagram en consultas reales por WhatsApp.",
    billing: "Plan SaaS · Hosting, SSL y cambios incluidos",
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
    icon: PackageSearch,
    title: "Catálogos Online con Control de Stock",
    summary:
      "Mostrá tus productos disponibles en tiempo real con pedidos a WhatsApp y descuento automático de inventario.",
    billing: "Plan SaaS · Sistema siempre sincronizado",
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
    icon: ShieldCheck,
    title: "Infraestructura IT & Ciberseguridad",
    summary:
      "Redes Wi-Fi estables, segmentadas y equipos protegidos para que la operación de tu local nunca se frene.",
    billing: "Plan SaaS · Monitoreo y soporte continuo",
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
    icon: Smartphone,
    title: "Experiencia Física con Etiquetas NFC",
    summary:
      "Conectá mesas o mostradores a tu menú, Wi-Fi o reseñas de Google con solo acercar el celular.",
    billing: "Plan SaaS · Enlaces y métricas administradas",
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
      <div className="rounded-lg border border-white/10 bg-[#181816] p-4 font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span>VELOCIDAD & CONVERSIÓN</span>
          <span className="text-emerald-400">0.18s</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded bg-[#111110] py-2">
            <p className="text-sm font-bold text-[#F97316]">100</p>
            <p className="text-[10px] text-zinc-500">SPEED</p>
          </div>
          <div className="rounded bg-[#111110] py-2">
            <p className="text-sm font-bold text-[#F97316]">100</p>
            <p className="text-[10px] text-zinc-500">SEO</p>
          </div>
          <div className="rounded bg-[#111110] py-2">
            <p className="text-sm font-bold text-emerald-400">24/7</p>
            <p className="text-[10px] text-zinc-500">ONLINE</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === "stock") {
    return (
      <div className="rounded-lg border border-white/10 bg-[#181816] p-4 font-mono text-xs">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-zinc-400">INVENTARIO EN VIVO</span>
          <button
            type="button"
            onClick={() => setStockCount((c) => (c > 0 ? c - 1 : 5))}
            className="rounded border border-[#EA580C]/40 bg-[#EA580C]/15 px-2 py-0.5 text-[10px] font-semibold text-[#F97316] transition hover:bg-[#EA580C] hover:text-white"
          >
            {stockCount > 0 ? "Simular venta" : "Reponer"}
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between rounded bg-[#111110] px-3 py-2">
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
      <div className="rounded-lg border border-white/10 bg-[#181816] p-4 font-mono text-xs">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-zinc-400">RED DEL COMERCIO</span>
          <span className="text-emerald-400">BLINDADA</span>
        </div>
        <div className="mt-3 space-y-1.5 text-[11px] text-zinc-300">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Wifi className="size-3.5 text-[#F97316]" /> Red Clientes / Caja
            </span>
            <span className="text-emerald-400">Aislada</span>
          </div>
          <div className="flex items-center justify-between">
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
    <div className="rounded-lg border border-white/10 bg-[#181816] p-4 font-mono text-xs">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-zinc-400">MOSTRADOR NFC</span>
        <button
          type="button"
          onClick={() => setNfcTapped((v) => !v)}
          className="rounded border border-[#EA580C]/40 bg-[#EA580C]/15 px-2 py-0.5 text-[10px] font-semibold text-[#F97316] transition hover:bg-[#EA580C] hover:text-white"
        >
          {nfcTapped ? "Reiniciar" : "Probar toque"}
        </button>
      </div>
      <div className="mt-3 flex items-center gap-3 rounded bg-[#111110] px-3 py-2">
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
  const activeService = servicesData.find((s) => s.id === activeId) ?? null;

  const toggleService = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      className={`mt-10 grid gap-8 lg:items-start ${
        activeService ? "lg:grid-cols-[1.05fr_0.95fr]" : "lg:grid-cols-1"
      }`}
    >
      {/* Selector minimalista de 4 servicios SaaS */}
      <div className="divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
        {servicesData.map((service) => {
          const isSelected = service.id === activeId;
          const Icon = service.icon;

          return (
            <div key={service.id}>
              <button
                type="button"
                aria-expanded={isSelected}
                onClick={() => toggleService(service.id)}
                className={`group flex w-full items-center justify-between gap-4 py-5 text-left transition ${
                  isSelected ? "bg-white px-4" : "px-1 hover:bg-white/60 hover:px-4"
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isSelected ? "text-[#EA580C]" : "text-[#78746A]"
                    }`}
                  >
                    {service.num}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#141412]">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#5C584F]">{service.summary}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <Icon
                    className={`size-4 transition ${
                      isSelected ? "text-[#EA580C]" : "text-[#78746A] group-hover:text-[#141412]"
                    }`}
                    strokeWidth={1.8}
                  />
                  <ChevronDown
                    className={`size-4 transition-transform duration-200 ${
                      isSelected ? "rotate-180 text-[#EA580C]" : "text-[#78746A]"
                    }`}
                  />
                </div>
              </button>

              {/* Detalle inline en mobile */}
              {isSelected && (
                <div className="mb-4 rounded-xl bg-[#141412] p-5 text-white lg:hidden">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#F97316]">
                      {service.billing}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveId(null)}
                      aria-label="Cerrar detalle"
                      className="rounded-md p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                  <div className="mt-3">
                    <ServicePreview type={service.previewType} />
                  </div>
                  <ul className="mt-4 space-y-2">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-xs text-zinc-300">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-[#F97316]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Panel de detalle SaaS (Desktop) */}
      {activeService && (
        <div className="hidden rounded-xl border border-[#2A2926] bg-[#141412] p-7 text-white lg:block">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#F97316]">
              {activeService.num} · {activeService.billing}
            </span>
            <button
              type="button"
              onClick={() => setActiveId(null)}
              aria-label="Cerrar detalle"
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] text-zinc-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="size-3.5" />
              Cerrar
            </button>
          </div>

          <h4 className="mt-5 font-display text-xl font-bold text-white">{activeService.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{activeService.summary}</p>

          <div className="mt-5">
            <ServicePreview type={activeService.previewType} />
          </div>

          <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
            {activeService.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5 text-sm text-zinc-200">
                <Check className="mt-0.5 size-4 shrink-0 text-[#F97316]" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
