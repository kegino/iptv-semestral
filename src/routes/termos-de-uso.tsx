import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — IPTV Semestral";
const DESCRIPTION =
  "Termos de Uso da IPTV Semestral: regras de contratação dos planos mensal, trimestral, semestral e anual, suporte e política de renovação sem fidelidade.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Termos de Uso", item: `${SITE_URL}/termos-de-uso` },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pb-16">
      <div className="border-b border-[#DCE5F2] bg-white">
        <div className="container-page py-8">
          <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
        </div>
      </div>

      <article className="container-page pt-12 mx-auto max-w-3xl">
        <div className="nordic-card rounded-3xl p-8 sm:p-12">
          <h1 className="font-display text-3xl font-bold text-[#0F172A] sm:text-4xl">
            Termos de Uso
          </h1>
          <p className="mt-3 text-sm text-[#475569]">Última atualização: 01 de maio de 2026</p>

          <div className="mt-8 space-y-6 text-[#475569] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">1. Aceitação</h2>
              <p className="mt-2">
                Ao contratar qualquer plano da IPTV Semestral — Mensal, Trimestral, Semestral ou Anual — você concorda integralmente com estes Termos de Uso e com nossa Política de Privacidade.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                2. Escopo do serviço
              </h2>
              <p className="mt-2">
                O serviço consiste na disponibilização de credenciais e lista de streaming compatível com M3U, MAG, HLS, MPEGTS e RTMP durante o prazo exato contratado (30, 90, 180 ou 365 dias), com acesso prévio mediante teste gratuito para validação do usuário.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                3. Uso pessoal e intransferível
              </h2>
              <p className="mt-2">
                As credenciais liberadas são de uso individual conforme o limite de conexões do plano contratado. O compartilhamento não autorizado de acessos simultâneos pode gerar bloqueio temporário por segurança.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                4. Pagamento e renovação sem fidelidade
              </h2>
              <p className="mt-2">
                A liberação ocorre após a confirmação do pagamento no gateway oficial. Não praticamos cobrança automática recorrente: ao término dos 6 meses (ou do ciclo escolhido), a renovação é totalmente opcional.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                5. Suporte técnico contínuo
              </h2>
              <p className="mt-2">
                Prestamos atendimento humano diário via WhatsApp para dúvidas de instalação, escolha de aplicativos e suporte técnico durante toda a vigência do plano.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                6. Atualizações deste termo
              </h2>
              <p className="mt-2">
                Estes Termos de Uso podem ser atualizados periodicamente para refletir melhorias operacionais, passando a vigorar a partir da publicação nesta página.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
