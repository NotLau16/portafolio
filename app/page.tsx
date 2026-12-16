import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gift, Heart, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import ScrollReveal from "./components/scroll-reveal";
import HeroParallax, { FloatingHeader } from "./components/hero-parallax";
import TiltedShowcase from "./components/tilted-showcase";
import ServicesFlip from "./components/services-flip";
import ContactSection from "./components/contact-section";

/* ───────────── Datos ───────────── */

const LINKS = {
  quote:
    "https://wa.me/5493875094662?text=Hola%20Lautaro%2C%20quiero%20consultar%20por%20un%20plan%20SaaS",
  whatsapp: "https://wa.me/5493875094662",
  email: "lautaronsdb@gmail.com",
};

const valuePillars = [
  {
    num: "01",
    label: "El problema",
    title: "Páginas lentas y soporte ausente",
    text: "Una web pesada te hace perder clientes que llegan desde Instagram o Google, y las agencias tradicionales te cobran caro y desaparecen tras la entrega.",
  },
  {
    num: "02",
    label: "La solución",
    title: "Abono mensual, cero inversión pesada",
    text: "En lugar de pagar una fortuna inicial, contratás un servicio SaaS mensual con servidor rápido, SSL, seguridad, actualizaciones y soporte técnico incluidos.",
  },
  {
    num: "03",
    label: "Lo que aporto a tu negocio",
    title: "Más consultas y operación ordenada",
    text: "Webs que cargan al instante, catálogos con stock conectado a WhatsApp y redes comerciales seguras para que vos solo te ocupes de vender.",
  },
];

const projects = [
  {
    num: "01",
    domain: "terrano-group.vercel.app",
    title: "Terrano Group",
    category: "Arquitectura & Obra · Salta",
    text: "Web corporativa con catálogo de proyectos 3D, video institucional y cotizador directo a WhatsApp.",
    image: "/proyecto-terrano-v2.png",
    href: "https://terrano-group.vercel.app",
  },
  {
    num: "02",
    domain: "gomez-barber.vercel.app",
    title: "Gomez Barber",
    category: "Negocio Local · Barrio Güemes",
    text: "Carta de servicios, estética luxury barbershop y reserva directa de turnos sin fricción.",
    image: "/proyecto-barberia-v2.png",
    href: "https://gomez-barber.vercel.app",
  },
  {
    num: "03",
    domain: "chidos-app.vercel.app",
    title: "Chido's Street Food",
    category: "Gastronomía & Pedidos · Salta",
    text: "Menú digital y plataforma de pedidos online con promos del día, buscador en vivo, carrito para delivery o retiro y panel de cocina.",
    image: "/proyecto-chidos.png",
    href: "https://chidos-app.vercel.app",
  },
  {
    num: "04",
    domain: "romasandwich.com.ar",
    title: "Roma Sandwich",
    category: "Fábrica & Catering · Córdoba",
    text: "Web comercial con catálogo interactivo por categorías, armado de carrito de sándwiches y picadas, y presupuestos directos a WhatsApp.",
    image: "/proyecto-roma.png",
    href: "https://romasandwich.com.ar",
  },
  {
    num: "05",
    domain: "kiosco-luz.vercel.app",
    title: "Kiosco de Luz",
    category: "Sistema POS & Caja · Multi-local",
    text: "Aplicación web de punto de venta y control de caja por turnos con venta rápida, precios editables y desglose por medio de pago.",
    image: "/proyecto-kiosco-luz.png",
    href: "https://kiosco-luz.vercel.app",
  },
  {
    num: "06",
    domain: "lo-de-paez-demo.crystalline-appeal.workers.dev",
    title: "Lo de Paez",
    category: "Tienda Online & Panel Admin · Córdoba",
    text: "Catálogo autogestionable por peso y combos armados con pedido directo a WhatsApp y panel para actualizar precios y stock al instante.",
    image: "/proyecto-lo-de-paez.png",
    href: "https://lo-de-paez-demo.crystalline-appeal.workers.dev",
  },
];

const giftCards = [
  {
    num: "01",
    title: "Cumpleaños para Todas las Edades",
    category: "Niños, Jóvenes y Adultos",
    description:
      "Torta interactiva con velas soplables, selector de 1 a 100 años, globos con deseos y caja 3D sorpresa.",
    href: "/tarjetas-interactivas/cumpleanos-todas-edades",
    icon: Sparkles,
  },
  {
    num: "02",
    title: "Tarjeta Mágica de Navidad & Fin de Año",
    category: "Navidad / Año Nuevo / Familia",
    description:
      "Nevada en tiempo real, árbol iluminado interactivo, bola de nieve y carta con buenos deseos.",
    href: "/tarjetas-interactivas/navidad",
    icon: Gift,
  },
  {
    num: "03",
    title: "Flores Digitales con Lluvia & Viento",
    category: "14 de Febrero / Romántico",
    description:
      "Ramo digital que crece, lluvia interactiva, balanceo orgánico con el viento y dedicatoria.",
    href: "/tarjetas-interactivas/flores",
    icon: Heart,
  },
  {
    num: "04",
    title: "Carta de Amor con Clave & Música",
    category: "Aniversarios / Parejas",
    description:
      "Acertijo con contraseña secreta, reproductor de música y efecto máquina de escribir.",
    href: "/tarjetas-interactivas/carta-aniversario",
    icon: Heart,
  },
  {
    num: "05",
    title: "Carta Interactiva de Recuerdos",
    category: "Cumpleaños / Día de la Madre",
    description:
      "Sobre 3D animado, polaroids giratorias, tarrito de razones y cuponera canjeable.",
    href: "/tarjetas-interactivas/cumpleanos",
    icon: Gift,
  },
];

function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">{children}</div>;
}

/* ───────────── Secciones ───────────── */

function ValueProposition() {
  return (
    <section
      id="propuesta"
      className="scroll-mt-16 bg-[#EDF1F5] pb-24 pt-12 text-[#0B0D10] sm:pb-32 sm:pt-16"
    >
      <Container>
        {/* Declaración editorial bicolor centrada */}
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
              01 / Por qué trabajar conmigo
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              Menos problemas técnicos.{" "}
              <span className="text-[#64748B]">Más resultados reales.</span>
            </h2>
          </div>
        </ScrollReveal>
      </Container>

      {/* Tira parallax inclinada de proyectos reales */}
      <TiltedShowcase />

      <Container>
        {/* Split 2 columnas estilo editorial + pasos */}
        <div className="mt-10 grid items-start gap-12 border-t border-[#CBD5E1] pt-14 lg:grid-cols-[0.95fr_1.15fr] lg:gap-16">
          <ScrollReveal direction="left">
            <div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D10] sm:text-3xl">
                Tecnología diseñada para acompañar tu negocio.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Soy Ingeniero en Software especializado en Redes y Desarrollador Web. Acompaño tu
                negocio mes a mes para que la tecnología sea tu aliado más fuerte.
              </p>

              <a
                href={LINKS.quote}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0B0D10] px-7 py-3.5 text-xs font-bold text-white transition hover:bg-[#EA580C]"
              >
                <span>Hablemos de tu negocio</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </ScrollReveal>

          <div className="divide-y divide-[#CBD5E1] border-b border-[#CBD5E1]">
            {valuePillars.map(({ num, label, title, text }, i) => (
              <ScrollReveal key={num} delay={i * 80}>
                <div className={`flex items-start gap-5 py-7 ${i === 0 ? "pt-0" : ""}`}>
                  <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-[#94A3B8] font-mono text-xs font-bold text-[#EA580C]">
                    {num}
                  </span>
                  <div>
                    <h4 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0D10] sm:text-[1.7rem]">
                      {label}
                    </h4>
                    <p className="mt-1.5 font-display text-sm font-semibold text-[#334155]">
                      {title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{text}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="scroll-mt-16 bg-[#090A0C] py-24 text-white sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollReveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F97316]">
              02 / Servicios SaaS
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Qué resolvemos mes a mes
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs text-zinc-300">
              MODELO SAAS · TODO INCLUIDO
            </span>
          </ScrollReveal>
        </div>

        <ServicesFlip />
      </Container>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="proyectos" className="scroll-mt-16 bg-[#EDF1F5] py-24 text-[#0B0D10] sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollReveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
              03 / Portafolio
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Trabajos <span className="text-[#64748B]">en producción</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <span className="inline-block rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 font-mono text-xs font-semibold text-[#475569]">
              06 PROYECTOS REALES
            </span>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.map(({ num, domain, title, category, text, image, href }, i) => (
            <ScrollReveal key={title} delay={i * 75}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#0B0D10] hover:shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 font-mono text-[11px]">
                  <span className="text-[#64748B]">
                    <strong className="mr-2 text-[#EA580C]">{num}</strong>
                    {domain}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0B0D10] opacity-70 transition group-hover:text-[#EA580C] group-hover:opacity-100">
                    Visitar
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#E2E8F0]">
                  <Image
                    src={image}
                    alt={`Proyecto: ${title}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                      {category}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0B0D10] transition group-hover:text-[#EA580C]">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{text}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F1F5F9] pt-4">
                    <span className="font-mono text-[11px] text-[#64748B]">EN VIVO</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF1F5] px-3.5 py-1.5 text-xs font-bold text-[#0B0D10] transition group-hover:bg-[#EA580C] group-hover:text-white">
                      Abrir sitio <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function InteractiveCards() {
  return (
    <section
      id="tarjetas"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/10 bg-[#101216] py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_0%,rgba(249,115,22,0.12),transparent)]"
      />

      <Container>
        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollReveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F97316]">
              04 / Pago Único · A Medida
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Tarjetas Web Interactivas
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              La única línea de pago único: regalos digitales con música, acertijos y animaciones
              personalizadas para fechas especiales.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <span className="inline-block rounded-full border border-[#F97316]/35 bg-[#EA580C]/15 px-4 py-1.5 font-mono text-xs font-semibold text-[#F97316]">
              PAGO ÚNICO · SIN MENSUALIDAD
            </span>
          </ScrollReveal>
        </div>

        <div className="relative z-10 mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {giftCards.map(({ num, title, category, description, href, icon: Icon }, i) => {
            const spanClass = i < 2 ? "lg:col-span-3" : "lg:col-span-2";

            return (
              <ScrollReveal key={title} delay={i * 70} className={spanClass}>
                <Link
                  href={href}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#090A0C]/90 p-7 transition duration-300 hover:-translate-y-1 hover:border-[#F97316]/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#F97316]">{num}</span>
                      <Icon
                        className="size-4 text-zinc-400 transition group-hover:text-[#F97316]"
                        strokeWidth={1.8}
                      />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white transition group-hover:text-[#F97316]">
                      {title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-zinc-500">{category}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{description}</p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-[#F97316]">
                    <span>Pago único</span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#F97316]/30 px-3 py-1 transition group-hover:bg-[#EA580C] group-hover:text-white">
                      Ver demo <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ───────────── Página ───────────── */

export default function Home() {
  return (
    <>
      <FloatingHeader />
      <main>
        <HeroParallax />
        <ValueProposition />
        <Services />
        <Portfolio />
        <InteractiveCards />
      </main>
      <ContactSection />
    </>
  );
}
