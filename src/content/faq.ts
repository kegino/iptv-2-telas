export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Como funciona o IPTV 2 Telas na prática?",
    a: "O IPTV 2 Telas permite assistir programação diferente em dois aparelhos simultaneamente — por exemplo, futebol ao vivo na Smart TV da sala enquanto outra pessoa vê filmes, séries ou desenhos no celular, tablet ou na TV do quarto. A ativação chega pelo WhatsApp em poucos minutos.",
  },
  {
    q: "Assistir em 2 aparelhos ao mesmo tempo faz o sinal travar?",
    a: "Não. Nossa infraestrutura utiliza servidores dedicados com compressão H265 (HEVC) e balanceamento inteligente de banda por conexão. Cada tela recebe sua própria rota otimizada no Brasil, evitando congelamentos mesmo em horários de pico e finais de campeonato.",
  },
  {
    q: "Qual velocidade de internet preciso para usar IPTV em 2 telas em 4K?",
    a: "Para rodar duas telas simultâneas em HD ou Full HD, 30 Mbps estáveis atendem com folga. Para duas conexões rodando em 4K UHD ao mesmo tempo, recomendamos a partir de 60 Mbps, preferencialmente com a Smart TV conectada por cabo Ethernet ou Wi-Fi 5 GHz.",
  },
  {
    q: "Quais aparelhos são compatíveis com o IPTV 2 Telas?",
    a: "Funciona em Smart TVs (Samsung Tizen, LG webOS, Android TV, Google TV e Roku), TV Box, Amazon Fire TV Stick, celulares Android, iPhone, iPad, computadores e receptores MAG. Suportamos listas M3U, Xtream Codes, HLS, MPEGTS e RTMP.",
  },
  {
    q: "Posso fazer um teste grátis antes de assinar?",
    a: "Sim! Liberamos um teste grátis pelo WhatsApp sem pedir cartão de crédito. Você valida a estabilidade, a qualidade 4K, os mais de 35.000 canais e o catálogo de filmes e séries diretamente nos seus aparelhos antes de escolher o plano.",
  },
  {
    q: "O suporte ajuda a configurar os dois dispositivos?",
    a: "Com certeza. Nosso atendimento humano no WhatsApp funciona todos os dias e acompanha você passo a passo na instalação e configuração dos aplicativos na Smart TV, celular ou TV Box, sem robôs e sem burocracia.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Posso usar a segunda tela fora de casa, no 4G ou em outro Wi-Fi?",
    a: "Sim! Você pode deixar a primeira tela conectada na Smart TV da sua residência e usar a segunda conexão no celular ou notebook durante viagens, no trabalho ou em outra rede Wi-Fi sem bloqueio de IP fixo.",
  },
  {
    q: "Quais conteúdos estão incluídos nos planos do IPTV 2 Telas?",
    a: "Todos os planos entregam o catálogo completo: mais de 35.000 canais ao vivo em 4K, Full HD, HD e SD, filmes e séries atualizados (dublados e legendados), futebol e esportes com pay-per-view, programação infantil/desenhos e categoria adulto (+18) protegida por senha.",
  },
  {
    q: "Quais são as formas de pagamento e em quanto tempo ativa?",
    a: "Aceitamos Pix com aprovação imediata, cartão de crédito e boleto bancário através do link oficial de assinatura. Assim que o pagamento é confirmado, seus dados de acesso chegam no WhatsApp em poucos minutos.",
  },
  {
    q: "Tem fidelidade ou cobrança automática no cartão?",
    a: "Não há fidelidade, multa de cancelamento nem renovação automática oculta. Quando seu período estiver perto do vencimento, basta nos chamar no WhatsApp para renovar mantendo todos os seus favoritos intactos.",
  },
];
