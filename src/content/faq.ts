export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Quanto custa o plano IPTV Semestral e qual a economia real?",
    a: "O plano IPTV Semestral custa R$170 para 180 dias (6 meses) de acesso completo, equivalente a R$28,33 por mês. Comparado a seis renovações mensais de R$35 (R$210), você economiza R$40 imediatamente e ainda trava o valor sem reajustes durante todo o semestre.",
  },
  {
    q: "O IPTV Semestral trava durante clássicos de futebol ou horários de pico?",
    a: "Não. Nossa rede opera com servidores H265 (HEVC) redundantes e rotas CDN dedicadas no Brasil. Mesmo nos jogos decisivos de Brasileirão, Libertadores e Champions League, o fluxo de vídeo se mantém estável em 4K, Full HD e HD.",
  },
  {
    q: "Posso fazer um teste grátis antes de fechar os 6 meses?",
    a: "Sim. Liberamos um teste gratuito pelo WhatsApp para você validar na sua própria TV e internet os mais de 35.000 canais ao vivo, filmes, séries e eventos esportivos antes de escolher o plano semestral ou qualquer outra duração.",
  },
  {
    q: "Em quais dispositivos o IPTV Semestral funciona?",
    a: "Funciona em Smart TVs (Samsung Tizen, LG webOS, Android TV, Google TV e Roku), TV Box, Amazon Fire Stick, celulares Android, iPhone, iPad, computadores e receptores MAG. Suportamos listas M3U e protocolos HLS, MPEGTS e RTMP.",
  },
  {
    q: "O suporte técnico continua ativo durante todos os 180 dias?",
    a: "Com certeza. Nosso atendimento humano funciona todos os dias pelo WhatsApp durante toda a vigência do seu plano — ajudando na instalação, troca de aparelho, ajustes de player e atualização de grade sem custo extra.",
  },
  {
    q: "A assinatura renova automaticamente no meu cartão?",
    a: "Não existe cobrança recorrente escondida nem fidelidade. Você paga uma única vez por Pix, cartão ou boleto no gateway oficial e, ao final dos 6 meses, decide livremente se deseja renovar.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "O catálogo de filmes e séries é atualizado durante os 6 meses?",
    a: "Sim. Novos filmes em lançamento, temporadas recentes de séries dubladas e legendadas, desenhos infantis e ajustes na grade de canais entram automaticamente na sua lista todas as semanas, sem precisar reinstalar nada.",
  },
  {
    q: "Qual velocidade de internet preciso para assistir em 4K H265?",
    a: "Graças à compressão H265 (HEVC), 15 Mbps estáveis já garantem Full HD impecável e 25 a 30 Mbps atendem transmissões 4K com folga. Para a melhor estabilidade nos 6 meses, recomendamos cabo Ethernet ou Wi-Fi 5 GHz.",
  },
  {
    q: "Posso trocar de aparelho ou TV no meio do plano semestral?",
    a: "Pode sim. Como o acesso não fica preso ao hardware de um único aparelho, basta chamar nosso suporte no WhatsApp que orientamos a migração da sua lista M3U/Xtream para a nova TV ou TV Box em poucos minutos.",
  },
  {
    q: "O pacote inclui categoria infantil e opção adulto (+18)?",
    a: "Sim. Todos os planos — mensal, trimestral, semestral e anual — trazem grade infantil completa e categoria adulto (+18) opcional com proteção por senha PIN configurável direto no aplicativo.",
  },
  {
    q: "Quanto tempo leva para liberar o IPTV após o pagamento?",
    a: "Pagamentos via Pix ou cartão confirmam em instantes e a ativação acontece em menos de 5 minutos. Você recebe seus dados de acesso e o passo a passo ilustrado direto no WhatsApp.",
  },
];
