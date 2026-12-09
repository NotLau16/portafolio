import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Gift, Heart, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import ScrollReveal from "./components/scroll-reveal";
import ServicesFlip from "./components/services-flip";
import ContactSection from "./components/contact-section";

/* ───────────── Datos ───────────── */

const LINKS = {
  quote: "https://wa.me/5493875094662?text=Hola%20Lautaro%2C%20quiero%20consultar%20por%20un%20plan%20SaaS",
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
    domain: "roma-sandwich.vercel.app",
    title: "Roma Sandwich",
    category: "Fábrica & Catering · Córdoba",
    text: "Web comercial con catálogo interactivo por categorías, armado de carrito de sándwiches y picadas, y presupuestos directos a WhatsApp.",
    image: "/proyecto-roma.png",
    href: "https://roma-sandwich.vercel.app",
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

/* ───────────── Piezas reutilizables ───────────── */

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]";

function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">{children}</div>;
}

function LogoSTL({ className }: { className?: string }) {
  return (
    <Image
      src="/logo-stl.png"
      alt="Logo STL"
      width={48}
      height={48}
      className={`rounded-lg object-cover ${className || "size-8"}`}
    />
  );
}

/* ───────────── Secciones ───────────── */

function Header() {
  const navItems = [
    ["Propuesta", "#propuesta"],
    ["Servicios SaaS", "#servicios"],
    ["Proyectos", "#proyectos"],
    ["Tarjetas", "#tarjetas"],
    ["Contacto", "#contacto"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#D8D3C8] bg-[#F6F4EF]/90 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#inicio" className={`flex items-center gap-2.5 ${focus}`}>
            <LogoSTL className="size-8" />
            <span className="font-display text-base font-extrabold tracking-tight text-[#141412]">
              STL
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#5C584F] md:flex">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className={`transition hover:text-[#141412] ${focus}`}>
                {label}
              </a>
            ))}
          </nav>

          <a
            href={LINKS.quote}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-lg bg-[#141412] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#EA580C] ${focus}`}
          >
            <span>Cotizar</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <nav className="flex items-center gap-5 overflow-x-auto border-t border-[#E5E0D5] py-2 text-xs font-medium text-[#5C584F] md:hidden">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} className="shrink-0 transition hover:text-[#EA580C]">
              {label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#2A2926] bg-[#111110] text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-studio-grid" />

      <Container>
        <div className="relative z-10 py-24 sm:py-32 lg:py-36">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-zinc-400">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-[#EA580C]" />
              </span>
              <span>Lautaro Sánchez · Desarrollo Web & IT</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              Tecnología que hace vender más a tu negocio,{" "}
              <span className="text-[#F97316]">sin complicaciones técnicas.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Webs rápidas, catálogos con control de stock y redes comerciales bajo{" "}
              <strong className="font-semibold text-white">modelo SaaS</strong>: un abono mensual
              con hosting, seguridad, soporte y mejoras continuas incluidas.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={220}>
            <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={LINKS.quote}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#D94E08] ${focus}`}
              >
                <span>Hablemos de tu negocio</span>
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href="#proyectos"
                className={`inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-white/40 hover:bg-white/10 hover:text-white ${focus}`}
              >
                <span>Ver proyectos</span>
                <ArrowRight className="size-4" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}

function ValueProposition() {
  return (
    <section
      id="propuesta"
      className="scroll-mt-16 border-b border-[#D8D3C8] bg-[#F6F4EF] py-20 sm:py-24"
    >
      <Container>
        <div className="max-w-2xl">
          <ScrollReveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
              01 / Por qué trabajar conmigo
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#141412] sm:text-4xl">
              Menos problemas técnicos. Más resultados reales.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C584F]">
              Soy Ingeniero en Software especializado en Redes y Desarrollador Web. Acompaño tu
              negocio mes a mes para que la tecnología sea tu aliado más fuerte.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-12 grid border-y border-[#D8D3C8] md:grid-cols-3 md:divide-x md:divide-[#D8D3C8]">
          {valuePillars.map(({ num, label, title, text }, i) => (
            <ScrollReveal key={num} delay={i * 80}>
              <div
                className={`py-8 md:px-7 ${i === 0 ? "md:pl-0" : ""} ${
                  i === 2 ? "md:pr-0" : ""
                } ${i < 2 ? "border-b border-[#D8D3C8] md:border-b-0" : ""}`}
              >
                <span className="font-mono text-xs font-bold text-[#EA580C]">{num}</span>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#141412] sm:text-[1.65rem]">
                  {label}
                </h3>
                <p className="mt-2 font-display text-sm font-semibold text-[#3A3833]">{title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#5C584F]">{text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="scroll-mt-16 border-b border-[#D8D3C8] bg-[#EFECE6] py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <ScrollReveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
              02 / Servicios SaaS
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#141412] sm:text-4xl">
              Qué resolvemos mes a mes
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <span className="inline-block border border-[#D8D3C8] bg-white px-3 py-1.5 font-mono text-xs text-[#5C584F]">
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
    <section id="proyectos" className="scroll-mt-16 border-b border-[#D8D3C8] bg-[#F6F4EF] py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <ScrollReveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
              03 / Portafolio
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#141412] sm:text-4xl">
              Trabajos en producción
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <span className="inline-block font-mono text-xs text-[#78746A]">
              06 PROYECTOS REALES
            </span>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {projects.map(({ num, domain, title, category, text, image, href }, i) => (
            <ScrollReveal key={title} delay={i * 80}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#D8D3C8] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#141412] hover:shadow-lg"
              >
                <div className="flex items-center justify-between border-b border-[#E5E0D5] bg-[#FAF9F6] px-4 py-2 font-mono text-[11px]">
                  <span className="text-[#78746A]">
                    <strong className="mr-2 text-[#EA580C]">{num}</strong>
                    {domain}
                  </span>
                  <ArrowUpRight className="size-3.5 text-[#78746A] transition group-hover:text-[#EA580C]" />
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E5E0D5] bg-[#EFECE6]">
                  <Image
                    src={image}
                    alt={`Proyecto: ${title}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#78746A]">
                    {category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#141412] transition group-hover:text-[#EA580C]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C584F]">{text}</p>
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
      className="scroll-mt-16 border-b border-[#2A2926] bg-[#181816] py-20 text-white sm:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <ScrollReveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F97316]">
              04 / Pago Único · A Medida
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Tarjetas Web Interactivas
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              La única línea de pago único: regalos digitales con música, acertijos y animaciones
              personalizadas para fechas especiales.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <span className="inline-block border border-[#F97316]/30 bg-[#EA580C]/10 px-3 py-1.5 font-mono text-xs font-semibold text-[#F97316]">
              PAGO ÚNICO · SIN MENSUALIDAD
            </span>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {giftCards.map(({ num, title, category, description, href, icon: Icon }, i) => {
            const spanClass = i < 2 ? "lg:col-span-3" : "lg:col-span-2";

            return (
              <ScrollReveal key={title} delay={i * 70} className={spanClass}>
                <Link
                  href={href}
                  className="group flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#111110] p-6 transition hover:-translate-y-1 hover:border-[#F97316]/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#F97316]">{num}</span>
                      <Icon
                        className="size-4 text-zinc-400 transition group-hover:text-[#F97316]"
                        strokeWidth={1.8}
                      />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-white transition group-hover:text-[#F97316]">
                      {title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-zinc-500">{category}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{description}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs font-semibold text-[#F97316]">
                    <span>Pago único</span>
                    <span className="inline-flex items-center gap-1 transition group-hover:translate-x-1">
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
      <Header />
      <main>
        <Hero />
        <ValueProposition />
        <Services />
        <Portfolio />
        <InteractiveCards />
      </main>
      <ContactSection />
    </>
  );
}
