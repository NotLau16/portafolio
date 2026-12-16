"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight, Check, Copy, ExternalLink, Send } from "lucide-react";
import ScrollReveal from "./scroll-reveal";

const CONTACT_INFO = {
  phone: "+54 9 387 509-4662",
  phoneRaw: "5493875094662",
  whatsappUrl:
    "https://wa.me/5493875094662?text=Hola%20Lautaro%2C%20quiero%20consultar%20por%20un%20plan%20SaaS",
  email: "lautaronsdb@gmail.com",
  gmailWebUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=lautaronsdb@gmail.com&su=Consulta%20Proyecto%20-%20STL",
};

/* Ícono oficial de WhatsApp SVG */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* Ícono oficial de Gmail SVG multicolor */
function GmailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M22.5 6.75V18a2.25 2.25 0 01-2.25 2.25h-3V11.25L22.5 6.75z" />
      <path fill="#34A853" d="M1.5 18a2.25 2.25 0 002.25 2.25h3v-9L1.5 6.75V18z" />
      <path
        fill="#EA4335"
        d="M17.25 4.5l-5.25 3.938L6.75 4.5A2.25 2.25 0 003.75 6.75l8.25 6.188 8.25-6.188A2.25 2.25 0 0017.25 4.5z"
      />
      <path fill="#FBBC05" d="M1.5 6.75c0-.987.64-1.85 1.564-2.133L6.75 7.5v3.75L1.5 6.75z" />
      <path
        fill="#C5221F"
        d="M22.5 6.75l-5.25 4.5V7.5l3.686-2.883A2.25 2.25 0 0122.5 6.75z"
      />
    </svg>
  );
}

export default function ContactSection() {
  const [copiedType, setCopiedType] = useState<"phone" | "email" | null>(null);
  const [quickMsg, setQuickMsg] = useState("");
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const copyToClipboard = (text: string, type: "phone" | "email") => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = quickMsg.trim()
      ? `Hola Lautaro, te escribo por mi negocio: ${quickMsg.trim()}`
      : "Hola Lautaro, quiero consultar por un plan SaaS";
    window.open(
      `https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <footer id="contacto" className="scroll-mt-16 border-t border-white/10 bg-[#090A0C] text-white">
      <div className="mx-auto w-full max-w-6xl px-6 pb-10 pt-24 sm:px-8 sm:pt-28">
        {/* Fila superior estilo editorial: consulta rápida + navegación */}
        <div className="grid gap-14 lg:grid-cols-[1.25fr_0.75fr]">
          <ScrollReveal>
            <div>
              <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-emerald-400">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                05 / Contacto directo
              </div>

              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Hablemos de tu negocio.
              </h2>

              {/* Input minimalista con borde inferior directo a WhatsApp */}
              <form onSubmit={handleQuickSubmit} className="mt-8 max-w-lg">
                <label
                  htmlFor="quick-msg"
                  className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                >
                  Contame brevemente qué necesitás hoy
                </label>
                <div className="mt-2 flex items-center border-b border-white/25 pb-2 transition-colors focus-within:border-[#F97316]">
                  <input
                    id="quick-msg"
                    type="text"
                    value={quickMsg}
                    onChange={(e) => setQuickMsg(e.target.value)}
                    placeholder="Ej: Web con catálogo para mi local..."
                    className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none sm:text-base"
                  />
                  <button
                    type="submit"
                    aria-label="Enviar consulta por WhatsApp"
                    className="ml-3 flex size-9 shrink-0 items-center justify-center rounded-full bg-[#EA580C] text-white transition hover:bg-[#D94E08]"
                  >
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </form>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Secciones
                </p>
                <ul className="mt-4 space-y-2.5 text-zinc-300">
                  <li>
                    <a href="#propuesta" className="transition hover:text-white">
                      Propuesta
                    </a>
                  </li>
                  <li>
                    <a href="#servicios" className="transition hover:text-white">
                      Servicios SaaS
                    </a>
                  </li>
                  <li>
                    <a href="#proyectos" className="transition hover:text-white">
                      Proyectos
                    </a>
                  </li>
                  <li>
                    <a href="#tarjetas" className="transition hover:text-white">
                      Tarjetas Web
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Ubicación
                </p>
                <p className="mt-4 leading-relaxed text-zinc-300">
                  Salta & Córdoba,
                  <br />
                  Argentina
                </p>
                <p className="mt-4 font-mono text-xs text-[#F97316]">
                  Atención directa mes a mes
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Canales directos (WhatsApp & Gmail) */}
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <ScrollReveal delay={120}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-[#121317] p-6 transition hover:border-[#25D366]/60">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <WhatsAppIcon className="size-5 text-[#25D366]" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      WhatsApp
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#25D366]">RESPUESTA RÁPIDA</span>
                </div>

                <p className="mt-4 font-display text-2xl font-bold tracking-tight text-white">
                  {CONTACT_INFO.phone}
                </p>
              </div>

              <div className="mt-6 flex gap-2.5">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-[#20ba59]"
                >
                  <WhatsAppIcon className="size-4" />
                  Abrir WhatsApp
                  <ExternalLink className="size-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => copyToClipboard(CONTACT_INFO.phone, "phone")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#090A0C] px-4 py-2.5 text-xs font-semibold text-zinc-300 transition hover:border-white/35 hover:text-white"
                >
                  {copiedType === "phone" ? (
                    <Check className="size-4 text-emerald-400" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                  <span>{copiedType === "phone" ? "Copiado" : "Copiar"}</span>
                </button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={180}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-[#121317] p-6 transition hover:border-[#EA4335]/60">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <GmailIcon className="size-5" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Gmail
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-red-400">PROPUESTAS</span>
                </div>

                <p className="mt-4 break-all font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {CONTACT_INFO.email}
                </p>
              </div>

              <div className="mt-6 flex gap-2.5">
                <a
                  href={CONTACT_INFO.gmailWebUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#EA4335] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#d9382b]"
                >
                  <Send className="size-4" />
                  Redactar correo
                  <ExternalLink className="size-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => copyToClipboard(CONTACT_INFO.email, "email")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#090A0C] px-4 py-2.5 text-xs font-semibold text-zinc-300 transition hover:border-white/35 hover:text-white"
                >
                  {copiedType === "email" ? (
                    <Check className="size-4 text-emerald-400" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                  <span>{copiedType === "email" ? "Copiado" : "Copiar"}</span>
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Logotipo gigante de ancho completo al pie (estilo TikTok FIND) */}
        <div className="mt-20 select-none overflow-hidden border-t border-white/10 pt-10 text-center">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <Image
              src="/logo-stl-v2.png"
              alt="Logo STL"
              width={96}
              height={96}
              className="size-12 rounded-2xl object-cover sm:size-20"
            />
            <span className="font-display text-[17vw] font-extrabold leading-[0.85] tracking-tighter text-white sm:text-[11vw] lg:text-[9.5rem]">
              STL<span className="text-[#F97316]">.</span>
            </span>
          </div>
        </div>

        {/* Barra legal final */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-xs text-zinc-500 sm:flex-row">
          <span>Soluciones Tecnológicas Lautaro</span>
          <span>© {currentYear} Lautaro Sánchez · Todos los derechos reservados.</span>
        </div>
      </div>
    </footer>
  );
}
