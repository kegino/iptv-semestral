import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  CalendarCheck2,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Smartphone,
  PlayCircle,
  Clock,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import { cn } from "@/lib/utils";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "IPTV Semestral — 6 Meses de Streaming 4K Sem Travar por R$170";
const DESCRIPTION =
  "Assine o plano IPTV Semestral (180 dias) por R$170 (R$28,33/mês): 35.000+ canais ao vivo, filmes, séries e futebol em 4K H265 sem travamentos. Teste grátis no WhatsApp.";

const EXPLORER_TABS = [
  {
    id: "canais",
    label: "Canais & 4K",
    icon: Tv,
    eyebrow: "Grade Completa 24/7",
    headline: "Mais de 35.000 canais ao vivo com compressão H265 estável",
    summary:
      "Canais abertos, fechados, jornalismo, documentários, variedades, infantil e programação internacional em 4K, Full HD, HD e SD com EPG atualizado.",
    metric: "35.000+",
    metricLabel: "Canais & sinais alternativos",
    bullets: [
      "Múltiplas opções de resolução (4K, Full HD, HD e SD) para qualquer velocidade de internet",
      "Guia de programação (EPG) organizado por categoria para navegar como TV tradicional",
      "Rotas redundantes no Brasil com decodificação H265 (HEVC) para abertura instantânea",
      "Compatível com M3U, Xtream Codes, MAG, HLS, MPEGTS e RTMP",
    ],
  },
  {
    id: "esportes",
    label: "Esportes & PPV",
    icon: Trophy,
    eyebrow: "Arquitetura para Picos de Audiência",
    headline: "Futebol, lutas e pay-per-view sem congelar na hora do gol",
    summary:
      "Acompanhe toda a temporada sem custo extra por jogo: Brasileirão, Libertadores, Copa do Brasil, Champions League, Premier League, UFC, F1 e NBA ao vivo.",
    metric: "100%",
    metricLabel: "Eventos PPV já inclusos",
    bullets: [
      "Sinais espelhados nos grandes clássicos para zerar buffering em domingos de rodada",
      "Canais esportivos em 60 fps para movimentos fluidos em futebol, tênis e automobilismo",
      "Todos os eventos pay-per-view liberados sem cobrança adicional durante os 6 meses",
      "Assista na Smart TV da sala ou acompanhe pelo celular fora de casa",
    ],
  },
  {
    id: "vod",
    label: "Filmes & Séries",
    icon: Film,
    eyebrow: "Cinema Sob Demanda Atualizado",
    headline: "Lançamentos semanais de cinema, séries completas e área Kids",
    summary:
      "Substitua múltiplas mensalidades de streaming por um único catálogo sob demanda com opções dubladas, legendadas, desenhos infantis e categoria adulto (+18) com senha.",
    metric: "Semanal",
    metricLabel: "Adição automática de novidades",
    bullets: [
      "Filmes recém-saídos do cinema e clássicos organizados por gênero e ano",
      "Séries completas com episódios atualizados automaticamente ao longo dos 180 dias",
      "Opções dubladas e legendadas em alta definição e 4K",
      "Categoria Kids dedicada e área adulto (+18) protegida por PIN opcional",
    ],
  },
  {
    id: "semestral",
    label: "Vantagens 6 Meses",
    icon: CalendarCheck2,
    eyebrow: "Economia Inteligente de 180 Dias",
    headline: "Pague R$28,33/mês no Semestral e esqueça renovações todo mês",
    summary:
      "O ciclo de 6 meses foi desenhado para quem quer desconto imediato de R$40 frente ao plano mensal, proteção contra reajustes e suporte técnico contínuo por meio ano.",
    metric: "R$40",
    metricLabel: "Economia direta no semestre",
    bullets: [
      "R$170 à vista no Pix, cartão ou boleto — equivalente a R$28,33 por mês",
      "Sem renovação automática surpresa e sem multas ou contratos de fidelidade",
      "Suporte humano diário no WhatsApp para trocar de TV ou app quando quiser",
      "Ativação em menos de 5 minutos após aprovação no teste grátis",
    ],
  },
] as const;

const BENEFITS = [
  {
    icon: Zap,
    title: "Servidores H265 sem travar",
    desc: "Compressão moderna e CDN dedicada mantêm o sinal fluido até em clássicos de altíssima audiência.",
  },
  {
    icon: CalendarCheck2,
    title: "180 dias sem burocracia",
    desc: "Você ativa uma vez e assiste por 6 meses inteiros sem se preocupar com vencimentos mensais.",
  },
  {
    icon: Tv,
    title: "35.000+ canais e VOD",
    desc: "Grade nacional e internacional em 4K, Full HD e HD somada a filmes, séries, desenhos e adulto (+18).",
  },
  {
    icon: Trophy,
    title: "Futebol e PPV inclusos",
    desc: "Brasileirão, Libertadores, Champions, UFC e Fórmula 1 liberados sem cobranças extras por evento.",
  },
  {
    icon: ShieldCheck,
    title: "Checkout seguro",
    desc: "Pagamento único via Pix, cartão ou boleto em ambiente protegido, sem cobrança recorrente oculta.",
  },
  {
    icon: Headphones,
    title: "Suporte humano diário",
    desc: "Time real no WhatsApp todos os dias — inclusive fins de semana — para instalar e tirar dúvidas.",
  },
];

const STEPS = [
  {
    n: "01",
    icon: CreditCard,
    title: "Teste ou escolha seus 6 meses",
    desc: "Solicite o teste grátis pelo WhatsApp ou garanta diretamente o plano IPTV Semestral de R$170 (R$28,33/mês).",
  },
  {
    n: "02",
    icon: Smartphone,
    title: "Receba os dados em minutos",
    desc: "Após confirmação por Pix, cartão ou boleto, enviamos login, URL M3U e tutorial ilustrado para seu aparelho.",
  },
  {
    n: "03",
    icon: PlayCircle,
    title: "Configure e curta por 180 dias",
    desc: "Abra o player na Smart TV, Fire Stick, TV Box ou celular e aproveite 35.000+ canais em 4K com suporte ativo.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "IPTV Semestral — Assinatura 6 Meses 4K",
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: "IPTV Semestral" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "9140",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `IPTV Semestral — Plano ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Guias recentes do Blog IPTV Semestral",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeTabId, setActiveTabId] = useState<(typeof EXPLORER_TABS)[number]["id"]>("canais");
  const currentTab = EXPLORER_TABS.find((t) => t.id === activeTabId) ?? EXPLORER_TABS[0];
  const CurrentIcon = currentTab.icon;

  return (
    <>
      <Hero />

      {/* Interactive 4-Tab Feature Explorer + Clean White Benefit Cards */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Explore a Plataforma"
            title={
              <>
                Tudo o que acompanha seu <span className="gradient-text">IPTV de 6 meses</span>
              </>
            }
            description="Navegue pelas abas abaixo para conhecer os recursos de grade ao vivo, esportes, catálogo sob demanda e economia do ciclo semestral."
          />

          {/* Interactive Tabs */}
          <div className="mt-10">
            <div
              role="tablist"
              aria-label="Recursos IPTV Semestral"
              className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2 rounded-2xl border border-[#DCE5F2] bg-white p-2 shadow-sm"
            >
              {EXPLORER_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTabId(tab.id)}
                    className={cn(
                      "inline-flex flex-1 min-w-[140px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer",
                      active
                        ? "bg-[#2563EB] text-white shadow-sm"
                        : "text-[#475569] hover:bg-slate-100 hover:text-[#0F172A]",
                    )}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Tab Architectural Panel */}
            <div
              role="tabpanel"
              className="mt-6 grid gap-8 rounded-3xl border border-[#DCE5F2] bg-white p-7 sm:p-10 shadow-[0_14px_40px_-20px_rgba(10,22,40,0.12)] lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  <CurrentIcon className="size-3.5" aria-hidden="true" />
                  {currentTab.eyebrow}
                </span>
                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                  {currentTab.headline}
                </h3>
                <p className="mt-3 text-base text-[#475569] leading-relaxed">
                  {currentTab.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {currentTab.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-[#0F172A]">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-[#0A1628] p-7 text-white relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-[#2563EB]/30 blur-2xl"
                  />
                  <div className="relative">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
                      Destaque do Módulo
                    </p>
                    <p className="mt-3 font-display text-5xl font-bold text-white">
                      {currentTab.metric}
                    </p>
                    <p className="mt-1 text-sm text-slate-300">{currentTab.metricLabel}</p>

                    <div className="mt-6 border-t border-white/10 pt-5 space-y-2.5 text-xs text-slate-300">
                      <p>• Ativação sem taxa de adesão em menos de 5 minutos</p>
                      <p>• Funciona em Smart TV, Fire Stick, TV Box, Android e iOS</p>
                      <p>• Teste grátis disponível antes de assinar o plano</p>
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5">
                      <WhatsAppButton
                        keyword={`Teste Grátis IPTV Semestral (${currentTab.label})`}
                        label="Testar Grátis Agora"
                        variant="whatsapp"
                        size="md"
                      />
                      <WhatsAppButton
                        href={CHECKOUT_URL}
                        keyword="Assinatura Plano IPTV Semestral"
                        label="Assinar 6 Meses — R$170"
                        variant="outline-dark"
                        size="sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 6 White Benefit Cards */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="nordic-card rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/40"
              >
                <div className="grid size-11 place-items-center rounded-xl bg-blue-50 text-[#2563EB]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">{title}</h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Grid Spotlighting Semestral R$170 */}
      <section id="planos" className="py-16 sm:py-24 border-t border-[#DCE5F2] bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos Transparentes"
            title={
              <>
                Escolha a duração e <span className="gradient-text">economize no Semestral</span>
              </>
            }
            description="Todos os planos liberam exatamente o mesmo servidor 4K H265 com 35.000+ canais. No plano Semestral você paga R$28,33/mês e garante 180 dias tranquilos."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline"
            >
              Ver comparativo completo dos planos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Column Icon Card Onboarding Flow on Blue-Tinted Band */}
      <section className="py-16 sm:py-24 bg-blue-50/60 border-y border-[#DCE5F2]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Onboarding Rápido"
            title="Do primeiro contato à tela em 4K em 3 passos"
            description="Sem técnicos em casa, sem cabos extras e sem burocracia: você ativa seu IPTV Semestral direto pelo WhatsApp."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map(({ n, icon: Icon, title, desc }) => (
              <article
                key={n}
                className="relative rounded-2xl border border-[#DCE5F2] bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-[#2563EB]/40"
              >
                <div className="flex items-center justify-between">
                  <div className="grid size-12 place-items-center rounded-xl bg-[#2563EB] text-white shadow-sm">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <span className="font-display text-3xl font-bold text-slate-200">{n}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#0F172A]">{title}</h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              Ver tutorial passo a passo completo <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Dark Cobalt Contrast CTA Band */}
      <section className="py-16 sm:py-24 bg-[#0A1628] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.32),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(6,182,212,0.18),transparent_55%)]"
        />
        <div className="container-page relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
              Teste Antes de Assinar
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
              Valide o sinal 4K na sua TV e feche seus{" "}
              <span className="gradient-text-on-dark">6 meses com confiança</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-300 sm:text-lg">
              Sem cartão para testar e sem fidelidade. Peça sua lista de avaliação gratuita no WhatsApp ou garanta agora o plano IPTV Semestral de R$170.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Semestral"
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

      {/* Crisp Light FAQ Accordion */}
      <section className="py-16 sm:py-24 bg-[#F4F7FC]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas Frequentes"
            title="Perguntas comuns sobre o IPTV Semestral"
            description="Transparência total sobre economia de 6 meses, estabilidade H265, aparelhos compatíveis e suporte."
          />
          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-[#475569]">
              Precisa de outra resposta?{" "}
              <Link to="/faq" className="font-semibold text-[#2563EB] hover:underline">
                Acesse o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-[#2563EB] hover:underline">
                fale com nossa equipe
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Guides Preview */}
      <section className="py-16 sm:py-20 border-t border-[#DCE5F2] bg-white">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Central de Guias"
              title="Artigos para aproveitar melhor seus 6 meses"
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline shrink-0"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group nordic-card rounded-2xl overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:border-[#2563EB]/40"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#0A1628]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] line-clamp-2 flex-1">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#475569]">
                    <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
