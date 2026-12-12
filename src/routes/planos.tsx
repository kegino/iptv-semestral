import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos IPTV Semestral — Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280";
const DESCRIPTION =
  "Compare todos os planos da IPTV Semestral: Mensal R$35, Trimestral R$90, Semestral R$170 (R$28,33/mês) e Anual R$280. 35.000+ canais, 4K H265, futebol, filmes e séries.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos IPTV Semestral",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `IPTV Semestral — Plano ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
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
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pb-16">
      <div className="border-b border-[#DCE5F2] bg-white">
        <div className="container-page py-8">
          <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
          <div className="mt-8">
            <SectionHeading
              eyebrow="Tabela Oficial de Planos"
              title={
                <>
                  Planos IPTV com <span className="gradient-text">melhor custo em 6 meses</span>
                </>
              }
              description="O mesmo servidor 4K H265 com mais de 35.000 canais, filmes, séries e esportes em todos os ciclos. Escolha o prazo ideal para sua rotina."
            />
          </div>
        </div>
      </div>

      <section className="container-page pt-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        {/* Comparison highlight table */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-[#DCE5F2] bg-white shadow-sm">
          <div className="border-b border-[#DCE5F2] bg-slate-50 px-6 py-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Resumo de economia por duração
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#DCE5F2] bg-white text-xs uppercase tracking-wider text-[#475569]">
                <tr>
                  <th className="px-6 py-3.5 font-semibold">Plano</th>
                  <th className="px-6 py-3.5 font-semibold">Duração</th>
                  <th className="px-6 py-3.5 font-semibold">Investimento</th>
                  <th className="px-6 py-3.5 font-semibold">Custo / Mês</th>
                  <th className="px-6 py-3.5 font-semibold">Economia vs Mensal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE5F2] text-[#0F172A]">
                <tr>
                  <td className="px-6 py-4 font-semibold">Mensal</td>
                  <td className="px-6 py-4 text-[#475569]">30 dias</td>
                  <td className="px-6 py-4 font-semibold">R$35</td>
                  <td className="px-6 py-4">R$35,00</td>
                  <td className="px-6 py-4 text-[#475569]">—</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold">Trimestral</td>
                  <td className="px-6 py-4 text-[#475569]">90 dias</td>
                  <td className="px-6 py-4 font-semibold">R$90</td>
                  <td className="px-6 py-4">R$30,00</td>
                  <td className="px-6 py-4 font-semibold text-emerald-700">R$15 economizados</td>
                </tr>
                <tr className="bg-blue-50/60">
                  <td className="px-6 py-4 font-bold text-[#2563EB]">Semestral (Destaque)</td>
                  <td className="px-6 py-4 font-medium">180 dias (6 meses)</td>
                  <td className="px-6 py-4 font-bold">R$170</td>
                  <td className="px-6 py-4 font-bold text-[#2563EB]">R$28,33</td>
                  <td className="px-6 py-4 font-bold text-emerald-700">R$40 economizados</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold">Anual</td>
                  <td className="px-6 py-4 text-[#475569]">365 dias</td>
                  <td className="px-6 py-4 font-semibold">R$280</td>
                  <td className="px-6 py-4">R$23,33</td>
                  <td className="px-6 py-4 font-semibold text-emerald-700">R$140 economizados</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Dark Navy CTA Card */}
        <div className="mt-16 rounded-3xl bg-[#0A1628] p-8 sm:p-12 text-center text-white relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.35),transparent_60%)]"
          />
          <div className="relative">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Quer testar antes de fechar seu plano IPTV Semestral?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-300">
              Peça um acesso gratuito de avaliação pelo WhatsApp ou ative diretamente seus 6 meses com Pix, cartão ou boleto.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis Planos IPTV Semestral"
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
