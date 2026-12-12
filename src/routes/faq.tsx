import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "FAQ IPTV Semestral — Perguntas Frequentes sobre Planos de 6 Meses";
const DESCRIPTION =
  "Tire todas as dúvidas sobre a IPTV Semestral: economia do plano de 6 meses, qualidade 4K H265, aparelhos compatíveis, teste grátis, renovação e suporte.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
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
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pb-16">
      <div className="border-b border-[#DCE5F2] bg-white">
        <div className="container-page py-8">
          <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
          <div className="mt-8">
            <SectionHeading
              eyebrow="Central de Ajuda"
              title={
                <>
                  Perguntas <span className="gradient-text">frequentes</span>
                </>
              }
              description="Respostas diretas sobre o plano IPTV Semestral, compatibilidade de aparelhos, velocidade recomendada e atendimento diário."
            />
          </div>
        </div>
      </div>

      <section className="container-page pt-14">
        <FaqAccordion items={FULL_FAQ} />
        <div className="mt-14 text-center">
          <WhatsAppButton
            keyword="Dúvidas FAQ IPTV Semestral"
            label="Tirar Dúvida no WhatsApp"
            variant="whatsapp"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
