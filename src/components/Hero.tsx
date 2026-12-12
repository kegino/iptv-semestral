import { Star, Tv, BadgeDollarSign, Cpu, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TELEMETRY = [
  { icon: Tv, value: "35.000+ Canais", sub: "Ao vivo, filmes e séries" },
  { icon: BadgeDollarSign, value: "R$28,33/mês", sub: "No plano semestral (R$170)" },
  { icon: Cpu, value: "Qualidade 4K H265", sub: "Full HD, HD e SD estáveis" },
  { icon: Zap, value: "Ativação < 5 min", sub: "Liberação imediata via WhatsApp" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Top Deep Cobalt Architectural Band */}
      <div className="relative bg-[#0A1628] text-white pt-14 pb-36 sm:pt-20 sm:pb-48">
        {/* Architectural grid & subtle radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.36),rgba(6,182,212,0.12)_50%,transparent_75%)] blur-2xl"
        />

        <div className="container-page relative text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-cyan-300 backdrop-blur-md">
            <span className="size-2 rounded-full bg-[#16A34A] animate-pulse" aria-hidden="true" />
            Plano 180 dias ativo — servidores H265 operando com 99,9% de estabilidade
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl">
            IPTV Semestral em 4K:{" "}
            <span className="gradient-text-on-dark">6 meses sem travar</span> com economia real
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Chega de renovar lista todo mês ou sofrer com buffering na hora do jogo. Garanta{" "}
            <strong className="text-white">180 dias de acesso completo</strong> a mais de 35.000 canais, filmes, séries e esportes por{" "}
            <strong className="text-cyan-300">R$170 (apenas R$28,33/mês)</strong>, com ativação rápida e suporte humano diário.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <WhatsAppButton
              keyword="Teste Grátis IPTV Semestral"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
              className="w-full sm:w-auto"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Plano IPTV Semestral 6 Meses"
              label="Assinar 6 Meses — R$170"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            />
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-4 text-sm text-slate-300">
            <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
              ))}
              <span className="ml-1.5 font-bold text-white">4,9/5</span>
            </div>
            <span className="hidden sm:inline text-slate-600" aria-hidden="true">•</span>
            <p>
              Mais de <strong className="text-white">9.100 clientes</strong> em planos de longa duração
            </p>
          </div>
        </div>
      </div>

      {/* Overlapping Framed Widescreen Stage + 4-Column Telemetry Bar */}
      <div className="container-page relative -mt-28 sm:-mt-36 pb-10">
        <div className="overflow-hidden rounded-3xl border border-[#2563EB]/30 bg-white shadow-[0_28px_70px_-18px_rgba(10,22,40,0.38)] ring-1 ring-[#2563EB]/20">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] max-h-[420px] w-full overflow-hidden bg-[#0A1628]">
            <img
              src={heroBg}
              alt="IPTV Semestral — sala moderna exibindo canais ao vivo, esportes e cinema em 4K H265"
              title="IPTV Semestral — Streaming 4K por 6 meses sem travamentos"
              width={1920}
              height={1080}
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/70 via-transparent to-[#0A1628]/20"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-white">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0A1628]/80 px-3 py-1.5 backdrop-blur-md border border-white/15">
                <span className="size-2 rounded-full bg-[#06B6D4]" aria-hidden="true" />
                Smart TV • Fire Stick • TV Box • Celular • MAG
              </span>
              <span className="hidden sm:inline-flex items-center rounded-full bg-[#2563EB]/90 px-3 py-1.5 font-semibold backdrop-blur-md">
                Economize R$40 no ciclo de 180 dias
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#DCE5F2] bg-white">
            {TELEMETRY.map(({ icon: Icon, value, sub }) => (
              <div key={value} className="flex items-center gap-3.5 px-5 py-4 sm:px-6 sm:py-5">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#2563EB]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm sm:text-base font-bold text-[#0F172A] truncate">
                    {value}
                  </p>
                  <p className="text-xs text-[#475569] truncate">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
