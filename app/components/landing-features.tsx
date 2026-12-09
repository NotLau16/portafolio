"use client";

import {
  ArrowRight,
  BadgeDollarSign,
  Layers,
  Lock,
  MessageSquareShare,
  Search,
  Smartphone,
  Zap,
} from "lucide-react";
import ScrollReveal from "./scroll-reveal";

const FEATURES = [
  {
    num: "01",
    icon: Layers,
    title: "Hasta 4 secciones",
    description:
      "Estructura pensada para convencer: qué hacés, por qué elegirte, tus trabajos realizados y contacto directo.",
    badge: "Estructura clara",
  },
  {
    num: "02",
    icon: Smartphone,
    title: "Diseño adaptado a celulares y tablets",
    description:
      "La gran mayoría de tus visitas llega desde el teléfono móvil. Tu página se adapta con fluidez a cualquier pantalla.",
    badge: "100% Mobile First",
  },
  {
    num: "03",
    icon: MessageSquareShare,
    title: "Formulario de contacto y redes integradas",
    description:
      "Botones directos de WhatsApp, formulario de consulta y redes sociales para que el cliente te hable con un solo toque.",
    badge: "Contacto directo",
  },
  {
    num: "04",
    icon: Zap,
    title: "Velocidad optimizada",
    description:
      "Una landing lenta pierde a la gente antes de que lea el título, sobre todo si llega desde un anuncio de Instagram o Google.",
    badge: "Carga instantánea",
  },
  {
    num: "05",
    icon: Search,
    title: "SEO básico para Google",
    description:
      "Título, descripción y estructura optimizada para que Google entienda perfectamente de qué se trata tu negocio.",
    badge: "Posicionamiento",
  },
  {
    num: "06",
    icon: Lock,
    title: "Hosting y certificado SSL incluidos",
    description:
      "Tu sitio web publicado en servidores rápidos, seguro con candado HTTPS y alta disponibilidad garantizada.",
    badge: "Seguridad & Nube",
  },
];

export default function LandingFeatures() {
  const quoteUrl =
    "https://wa.me/5493875094662?text=Hola%20Lautaro%2C%20quiero%20cotizar%20una%20landing%20page%20para%20mi%20negocio";

  return (
    <section
      id="que-incluye"
      className="scroll-mt-16 border-b border-[#D8D3C8] bg-white py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.25fr] lg:items-start">
          {/* Columna izquierda: Título + Garantía de Pago Único */}
          <div className="lg:sticky lg:top-24">
            <ScrollReveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
                03 / Transparencia total · Todo incluido
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#141412] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                ¿Qué incluye tu Landing Page?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C584F] sm:text-lg">
                Esto es exactamente lo que te entrego cuando creamos tu página web: una herramienta
                lista para vender, rápida y sin letra chica.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <div className="mt-8 rounded-2xl border border-[#141412] bg-[#141412] p-7 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-[#EA580C] text-white">
                    <BadgeDollarSign className="size-5" strokeWidth={2} />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#F97316]">
                    Cero mensualidades
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                  Pago único. Sin cuota mensual
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  Sin cuotas mensuales por la página. Pagás una sola vez por el desarrollo y el
                  sitio web queda 100% en tus manos.
                </p>

                <a
                  href={quoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#D94E08]"
                >
                  <span>Pedir presupuesto</span>
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Columna derecha: Lista técnica numerada */}
          <div className="divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
            {FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <ScrollReveal key={feature.title} delay={idx * 60}>
                  <div className="group flex items-start gap-5 py-6 sm:gap-6 sm:py-7">
                    <span className="mt-1 font-mono text-xs font-semibold text-[#78746A] group-hover:text-[#EA580C]">
                      {feature.num}
                    </span>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-bold tracking-tight text-[#141412] sm:text-xl">
                          {feature.title}
                        </h3>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#78746A]">
                          {feature.badge}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#5C584F]">
                        {feature.description}
                      </p>
                    </div>

                    <div className="mt-0.5 hidden size-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E0D5] bg-[#F6F4EF] text-[#141412] transition group-hover:border-[#EA580C] group-hover:bg-[#EA580C] group-hover:text-white sm:flex">
                      <Icon className="size-4" strokeWidth={1.8} />
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
