import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — IPTV Semestral";
const DESCRIPTION =
  "Política de Privacidade da IPTV Semestral: transparência sobre coleta mínima de dados, pagamentos protegidos e direitos do titular conforme a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pb-16">
      <div className="border-b border-[#DCE5F2] bg-white">
        <div className="container-page py-8">
          <Breadcrumb
            items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]}
          />
        </div>
      </div>

      <article className="container-page pt-12 mx-auto max-w-3xl">
        <div className="nordic-card rounded-3xl p-8 sm:p-12">
          <h1 className="font-display text-3xl font-bold text-[#0F172A] sm:text-4xl">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-[#475569]">Última atualização: 01 de maio de 2026</p>

          <div className="mt-8 space-y-6 text-[#475569] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                1. Informações coletadas
              </h2>
              <p className="mt-2">
                Coletamos apenas os dados estritamente necessários para ativação e suporte da sua assinatura IPTV Semestral: nome, número de WhatsApp, e-mail (quando informado no checkout) e confirmação de pagamento emitida pelo gateway oficial. Dados bancários ou de cartão nunca são armazenados em nossos servidores.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                2. Finalidade de uso
              </h2>
              <p className="mt-2">
                As informações são utilizadas exclusivamente para liberação de credenciais, suporte técnico durante toda a vigência do plano escolhido, envio de instruções de instalação e avisos de vencimento. Não vendemos nem compartilhamos seus dados com terceiros para fins publicitários.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                3. Cookies e métricas
              </h2>
              <p className="mt-2">
                Utilizamos cookies essenciais para o correto carregamento das páginas e métricas agregadas e anônimas de desempenho para aprimorar a experiência de navegação.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                4. Seus direitos conforme a LGPD
              </h2>
              <p className="mt-2">
                De acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar a confirmação, atualização, portabilidade ou exclusão dos seus dados pessoais a qualquer momento através do nosso atendimento.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">5. Canal de contato</h2>
              <p className="mt-2">
                Dúvidas sobre esta Política de Privacidade podem ser encaminhadas diretamente à nossa equipe pelo WhatsApp oficial {WHATSAPP_DISPLAY}.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
