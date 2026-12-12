import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Wifi,
  MonitorPlay,
  Globe,
  CalendarCheck2,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do IPTV Semestral — 4K H265, 35.000+ Canais e Economia";
const DESCRIPTION =
  "Descubra todas as vantagens de assinar IPTV Semestral: 6 meses sem reajustes, servidores H265 sem travamentos, 35.000+ canais, futebol ao vivo e suporte humano.";

const BENEFITS = [
  {
    icon: Zap,
    t: "Servidores H265 sem travar",
    d: "Codec HEVC moderno combinado com CDN brasileira entrega 4K limpo mesmo em conexões domésticas comuns.",
  },
  {
    icon: CalendarCheck2,
    t: "180 dias com preço travado",
    d: "No plano IPTV Semestral você paga R$28,33/mês (R$170 total) e evita reajustes ou renovações mensais.",
  },
  {
    icon: Tv,
    t: "35.000+ canais ao vivo",
    d: "Grade completa nacional e internacional atualizada todos os dias em 4K, Full HD, HD e SD.",
  },
  {
    icon: Film,
    t: "Filmes, séries e Kids",
    d: "Biblioteca sob demanda renovada semanalmente com lançamentos dublados, legendados e área infantil.",
  },
  {
    icon: Trophy,
    t: "Esportes e Pay-Per-View",
    d: "Brasileirão, Libertadores, Champions League, UFC, F1 e NBA inclusos na assinatura sem taxas extras.",
  },
  {
    icon: MonitorPlay,
    t: "Compatibilidade multiplataforma",
    d: "Roda em Smart TV Samsung, LG, Roku, Android TV, Fire Stick, TV Box, celular Android, iPhone, PC e MAG.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Suporte completo aos protocolos mais rápidos do mercado para funcionar nos melhores players IPTV.",
  },
  {
    icon: Wifi,
    t: "Estabilidade em horário de pico",
    d: "Capacidade balanceada para clássicos de futebol, finais e grandes eventos com milhares de acessos simultâneos.",
  },
  {
    icon: ShieldCheck,
    t: "Categoria adulto (+18) com PIN",
    d: "Acesso opcional protegido por senha diretamente no player para garantir controle familiar na sala.",
  },
  {
    icon: Headphones,
    t: "Suporte humano todos os dias",
    d: "Atendimento real via WhatsApp do dia 1 ao dia 180 para configurar, migrar aparelhos e tirar dúvidas.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pb-16">
      <div className="border-b border-[#DCE5F2] bg-white">
        <div className="container-page py-8">
          <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
          <div className="mt-8">
            <SectionHeading
              eyebrow="Engenharia & Catálogo"
              title={
                <>
                  Por que 9.100+ assinantes escolhem o{" "}
                  <span className="gradient-text">IPTV Semestral</span>
                </>
              }
              description="Infraestrutura preparada para 6 meses contínuos de streaming 4K, somada a um catálogo completo e atendimento humano de verdade."
            />
          </div>
        </div>
      </div>

      <section className="container-page pt-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="nordic-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-[#2563EB]/40"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-blue-50 text-[#2563EB]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#0F172A]">{t}</h2>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-[#0A1628] p-10 sm:p-14 text-center text-white relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.32),transparent_65%)]"
          />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Comprove cada benefício na sua TV hoje mesmo
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-300">
              Peça o teste gratuito no WhatsApp sem informar cartão e avalie o carregamento instantâneo dos canais em 4K H265.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis Benefícios IPTV Semestral"
                label="Solicitar Teste Grátis"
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
          </div>
        </div>
      </section>
    </div>
  );
}
