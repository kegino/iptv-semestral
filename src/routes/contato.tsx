import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato IPTV Semestral — Atendimento Humano Diário no WhatsApp";
const DESCRIPTION =
  "Fale diretamente com a equipe da IPTV Semestral pelo WhatsApp. Suporte humano todos os dias para teste grátis, assinatura de 6 meses, renovação e configuração.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "IPTV Semestral",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pb-16">
      <div className="border-b border-[#DCE5F2] bg-white">
        <div className="container-page py-8">
          <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
          <div className="mt-8">
            <SectionHeading
              eyebrow="Atendimento Oficial"
              title={
                <>
                  Fale com a equipe <span className="gradient-text">IPTV Semestral</span>
                </>
              }
              description="Atendimento humano todos os dias pelo WhatsApp — sem robôs intermináveis. Escolha o assunto abaixo para agilizar seu contato."
            />
          </div>
        </div>
      </div>

      <section className="container-page pt-14">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Assinatura e Teste Grátis",
              d: "Quer testar sem compromisso ou ativar seu plano IPTV Semestral de 6 meses? Receba o acesso em menos de 5 minutos.",
              k: "Assinatura e Teste IPTV Semestral",
            },
            {
              icon: Clock,
              t: "Renovação de Plano",
              d: "Está concluindo seus 6 meses? Renove rapidamente mantendo sua lista, categorias favoritas e histórico no player.",
              k: "Renovação IPTV Semestral",
            },
            {
              icon: Shield,
              t: "Suporte Técnico H265",
              d: "Trocou de Smart TV, precisa configurar um novo aplicativo ou otimizar o 4K? Nossa equipe ajuda passo a passo.",
              k: "Suporte Técnico IPTV Semestral",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="nordic-card rounded-2xl p-7 flex flex-col">
              <div className="grid size-11 place-items-center rounded-xl bg-blue-50 text-[#2563EB]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#0F172A]">{t}</h2>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed flex-1">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#0A1628] p-10 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
            Canal Oficial • Todos os dias
          </p>
          <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
            WhatsApp: {WHATSAPP_DISPLAY}
          </p>
          <p className="mt-2 text-sm text-slate-300">
            Resposta rápida para novos assinantes e clientes ativos em planos de longa duração.
          </p>
        </div>
      </section>
    </div>
  );
}
