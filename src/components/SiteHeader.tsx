import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-lg font-bold text-[#0F172A] shrink-0"
          aria-label="IPTV Semestral — Página Inicial"
        >
          <img
            src="/logo.webp"
            alt="Logo IPTV Semestral 6M"
            title="IPTV Semestral"
            width={36}
            height={36}
            decoding="async"
            className="size-9 /20 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
          />
          <span className="tracking-tight">
            IPTV <span className="text-[#2563EB]">Semestral</span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden xl:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
              activeProps={{ className: "bg-blue-50 text-[#2563EB] font-semibold" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <WhatsAppButton
            keyword="Teste Grátis IPTV Semestral"
            label="Teste"
            variant="whatsapp"
            size="sm"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura Plano IPTV Semestral"
            label="Assinar"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="xl:hidden inline-flex size-10 items-center justify-center rounded-lg border border-[#DCE5F2] bg-white text-[#0F172A] hover:bg-slate-50"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden border-t border-[#DCE5F2] bg-white shadow-lg">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#475569] hover:bg-slate-50 hover:text-[#0F172A]"
                activeProps={{ className: "bg-blue-50 text-[#2563EB] font-semibold" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 pt-3 border-t border-[#DCE5F2]">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Semestral"
                label="Teste Grátis"
                variant="whatsapp"
                size="sm"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura Plano IPTV Semestral"
                label="Assinar 6M"
                variant="primary"
                size="sm"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
