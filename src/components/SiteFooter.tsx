import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 bg-[#0A1628] text-slate-300 border-t border-white/10">
      <div className="container-page py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5 font-display text-xl font-bold text-white">
            <img
              src="/logo.webp"
              alt="Logo IPTV Semestral 6M"
              title="IPTV Semestral"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 /40 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>
              IPTV <span className="text-cyan-400">Semestral</span>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
            Assinatura IPTV de longa duração com 35.000+ canais, filmes, séries e esportes em 4K H265. Economize no plano de 6 meses (R$28,33/mês) com estabilidade comprovada e suporte humano diário.
          </p>
          <p className="mt-3 text-xs font-medium text-cyan-300">
            WhatsApp oficial: {WHATSAPP_DISPLAY}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <WhatsAppButton
              keyword="Atendimento IPTV Semestral"
              label="Falar no WhatsApp"
              variant="whatsapp"
              size="sm"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura Plano IPTV Semestral"
              label="Assinar 6 Meses"
              variant="primary"
              size="sm"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/planos" className="hover:text-white transition-colors">
                Planos IPTV Semestral
              </Link>
            </li>
            <li>
              <Link to="/beneficios" className="hover:text-white transition-colors">
                Benefícios e 4K H265
              </Link>
            </li>
            <li>
              <Link to="/como-funciona" className="hover:text-white transition-colors">
                Como Funciona
              </Link>
            </li>
            <li>
              <Link to="/teste" className="hover:text-white transition-colors">
                Teste Grátis
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-white transition-colors">
                Blog e Guias
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-white transition-colors">
                Perguntas Frequentes
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Planos
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/planos" className="hover:text-white transition-colors">
                Mensal — R$35
              </Link>
            </li>
            <li>
              <Link to="/planos" className="hover:text-white transition-colors">
                Trimestral — R$90
              </Link>
            </li>
            <li>
              <Link to="/planos" className="text-cyan-300 font-semibold hover:text-cyan-200 transition-colors">
                Semestral — R$170
              </Link>
            </li>
            <li>
              <Link to="/planos" className="hover:text-white transition-colors">
                Anual — R$280
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/contato" className="hover:text-white transition-colors">
                Contato
              </Link>
            </li>
            <li>
              <Link to="/politica-de-privacidade" className="hover:text-white transition-colors">
                Política de Privacidade
              </Link>
            </li>
            <li>
              <Link to="/termos-de-uso" className="hover:text-white transition-colors">
                Termos de Uso
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {year} IPTV Semestral. Todos os direitos reservados.</p>
          <p>Compatível com M3U, MAG, HLS, MPEGTS, RTMP e H265.</p>
        </div>
      </div>
    </footer>
  );
}
