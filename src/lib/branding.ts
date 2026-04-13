export const brandSuggestions = [
  "Promo Pronta",
  "Venda em Minutos",
  "Oferta Flash Copy",
  "Copy de Oferta",
  "Anuncio Relampago",
];

export const branding = {
  name: process.env.NEXT_PUBLIC_APP_NAME ?? "Promo Pronta",
  shortName: "PP",
  domainSuggestion: "vendaminutos.com.br",
  alternateDomains: ["promopronta.com.br", "copydeoferta.com.br"],
  slogan: "Seu produto entra. Seu anuncio sai pronto para vender.",
  valueProposition:
    "Transforme informacoes simples de um produto em anuncios prontos para copiar e colar.",
  heroPitch:
    "Crie textos prontos para WhatsApp, Instagram, TikTok e grupos de ofertas em segundos.",
  colors: [
    { name: "Verde Conversao", hex: "#14532D" },
    { name: "Laranja Oferta", hex: "#F97316" },
    { name: "Areia Clara", hex: "#F5F7F2" },
    { name: "Verde Neblina", hex: "#D7F6DC" },
    { name: "Grafite", hex: "#18211B" },
  ],
  visualIdentity: [
    "Cards claros com profundidade suave para parecer ferramenta premium e confiavel.",
    "Verde escuro nas acoes principais para reforcar conversao, credibilidade e foco comercial.",
    "Laranja em selos, descontos e CTAs secundarios para destacar urgencia sem poluir a interface.",
  ],
};
