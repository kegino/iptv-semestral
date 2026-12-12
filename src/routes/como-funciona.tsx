import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Funciona o IPTV Semestral — Ativação em Menos de 5 Minutos";
const DESCRIPTION =
  "Passo a passo completo de como funciona a assinatura IPTV Semestral: teste grátis, escolha do plano de 6 meses, instalação do aplicativo e suporte contínuo.";

const STEPS = [
  {
    n: "01",
    t: "Solicite teste ou escolha o plano",
    d: "Você pode começar testando gratuitamente pelo WhatsApp ou escolher direto o plano Semestral de R$170 (180 dias) ou outra duração.",
  },
  {
    n: "02",
    t: "Pagamento único e seguro",
    d: "Conclua o pedido no checkout protegido via Pix (confirmação imediata), cartão de crédito ou boleto, sem cobrança recorrente escondida.",
  },
  {
    n: "03",
    t: "Receba seus dados de acesso",
    d: "Em menos de 5 minutos você recebe no WhatsApp seu usuário, senha, link M3U/Xtream e a recomendação do melhor aplicativo.",
  },
  {
    n: "04",
    t: "Instale o player no seu aparelho",
    d: "Baixe um aplicativo compatível (IPTV Smarters Pro, TiviMate, XCIPTV ou similar) na sua Smart TV, TV Box, Fire Stick ou celular.",
  },
  {
    n: "05",
    t: "Importe a lista em segundos",
    d: "Insira os dados enviados e a grade com 35.000+ canais, filmes, séries e guia EPG carrega automaticamente em 4K H265.",
  },
  {
    n: "06",
    t: "Assista por 6 meses com suporte",
    d: "Durante todos os 180 dias, nossa equipe humana segue à disposição no WhatsApp para atualizações, ajustes ou troca de aparelho.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como ativar o IPTV Semestral",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pb-16">
      <div className="border-b border-[#DCE5F2] bg-white">
        <div className="container-page py-8">
          <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
          <div className="mt-8">
            <SectionHeading
              eyebrow="Passo a Passo"
              title={
                <>
                  Ativação rápida, <span className="gradient-text">sem técnico e sem cabos</span>
                </>
              }
              description="Veja como é simples configurar seu IPTV Semestral na Smart TV, TV Box, Fire Stick ou celular em poucos minutos."
            />
          </div>
        </div>
      </div>

      <section className="container-page pt-14">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="nordic-card rounded-2xl p-7 transition-all hover:-translate-y-1 hover:border-[#2563EB]/40"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#2563EB] font-display text-sm font-bold text-white">
                {s.n}
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-[#0F172A]">{s.t}</h2>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ativação IPTV Semestral"
            label="Começar com Teste Grátis"
            variant="whatsapp"
            size="lg"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura Plano IPTV Semestral"
            label="Assinar 6 Meses — R$170"
            variant="primary"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
