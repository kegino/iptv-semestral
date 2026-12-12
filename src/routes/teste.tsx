import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis IPTV Semestral — Valide 4K H265 Antes de Assinar";
const DESCRIPTION =
  "Solicite agora seu teste gratuito da IPTV Semestral pelo WhatsApp. Confira 35.000+ canais, filmes, séries e futebol em 4K sem travar antes de fechar seus 6 meses.";

const INCLUDES = [
  "Liberação rápida em menos de 5 minutos pelo WhatsApp",
  "Acesso ao catálogo completo com 35.000+ canais em 4K, Full HD, HD e SD",
  "Filmes e séries dublados e legendados prontos para testar",
  "Esportes ao vivo, futebol e canais pay-per-view ativos",
  "Compatível com Smart TV, Fire Stick, TV Box, Android, iPhone e MAG",
  "Sem necessidade de cadastrar cartão de crédito para testar",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pb-16">
      <div className="border-b border-[#DCE5F2] bg-white">
        <div className="container-page py-8">
          <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
        </div>
      </div>

      <section className="container-page pt-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Avaliação Sem Compromisso"
              title={
                <>
                  Teste o <span className="gradient-text">IPTV Semestral</span> antes de pagar
                </>
              }
              description="Queremos que você feche seus 6 meses com 100% de segurança. Experimente a fluidez do codec H265 na sua TV e na sua internet agora mesmo."
              center={false}
            />

            <ul className="mt-8 space-y-3.5">
              {INCLUDES.map((i) => (
                <li key={i} className="flex items-start gap-3 text-[#0F172A]">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span className="text-sm sm:text-base">{i}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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

          <aside className="lg:col-span-5 rounded-3xl bg-[#0A1628] p-8 sm:p-10 text-white relative overflow-hidden shadow-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-[#2563EB]/30 blur-2xl"
            />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                <ShieldCheck className="size-4" aria-hidden="true" />
                Zero risco • Sem cartão
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                Como liberar seu teste em 3 passos
              </h2>
              <ol className="mt-6 space-y-4 text-sm text-slate-300 leading-relaxed">
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                    1
                  </span>
                  <span>
                    Toque em <strong className="text-white">"Solicitar Teste Grátis"</strong> para abrir o WhatsApp com sua mensagem já preenchida.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                    2
                  </span>
                  <span>
                    Informe qual dispositivo você utiliza (Smart TV, Fire Stick, TV Box ou celular) e receba os dados de acesso.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                    3
                  </span>
                  <span>
                    Valide a imagem 4K e, quando aprovar, converta o mesmo login para o plano IPTV Semestral de R$170.
                  </span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
