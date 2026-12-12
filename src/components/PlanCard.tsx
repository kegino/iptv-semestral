import { Check, Sparkles } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  monthlyEquivalent: string;
  savings?: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries atualizados",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol e Esportes ao vivo",
  "Desenhos e categoria Kids",
  "Categoria Adulto (+18) opcional",
  "Conteúdos Legendados e Dublados",
  "Servidores H265 sem travamentos",
  "Compatível M3U, MAG, HLS, MPEGTS, RTMP",
  "Suporte humano diário no WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 mês de acesso",
    monthlyEquivalent: "R$35,00 / mês",
    keyword: "Plano Mensal IPTV Semestral",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$90",
    period: "3 meses de acesso",
    monthlyEquivalent: "R$30,00 / mês",
    savings: "Economize R$15",
    keyword: "Plano Trimestral IPTV Semestral",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 meses (180 dias)",
    monthlyEquivalent: "R$28,33 / mês",
    savings: "Economize R$40 no semestre",
    keyword: "Plano IPTV Semestral 6 Meses",
    featured: true,
    badge: "Melhor Custo 6 Meses — R$28,33/mês",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$280",
    period: "12 meses de acesso",
    monthlyEquivalent: "R$23,33 / mês",
    savings: "Economize R$140 no ano",
    keyword: "Plano Anual IPTV Semestral",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "bg-white border-2 border-[#2563EB] shadow-[0_22px_50px_-16px_rgba(37,99,235,0.3)] ring-4 ring-[#2563EB]/10"
          : "nordic-card hover:border-[#2563EB]/40",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#2563EB] px-3.5 py-1 text-[11px] font-bold text-white shadow-md">
          <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="pt-2 text-center">
        <h3 className="font-display text-xl font-bold text-[#0F172A]">{plan.name}</h3>
        <div className="mt-3 flex items-baseline justify-center gap-1">
          <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F172A]">
            {plan.price}
          </span>
        </div>
        <p className="mt-1 text-sm font-medium text-[#475569]">{plan.period}</p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
          <span
            className={cn(
              "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
              plan.featured
                ? "bg-blue-50 text-[#2563EB]"
                : "bg-slate-100 text-[#475569]",
            )}
          >
            {plan.monthlyEquivalent}
          </span>
          {plan.savings && (
            <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              {plan.savings}
            </span>
          )}
        </div>
      </header>

      <ul className="mt-6 flex-1 space-y-2.5 border-t border-[#DCE5F2] pt-5 text-sm">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <span
              className={cn(
                "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full",
                plan.featured ? "bg-[#2563EB] text-white" : "bg-blue-50 text-[#2563EB]",
              )}
            >
              <Check className="size-3" aria-hidden="true" />
            </span>
            <span className="text-[#475569] leading-snug">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "whatsapp"}
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} IPTV Semestral`}
          label="Testar Grátis Antes"
          variant="secondary"
          size="sm"
        />
      </div>
    </article>
  );
}
