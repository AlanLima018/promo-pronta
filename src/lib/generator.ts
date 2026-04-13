import type { GeneratedPieces, GeneratorFormData, Tone } from "./types";

function formatMoney(value?: number) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "";
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "");
}

function calculateMetrics(oldPriceInput: string, currentPriceInput: string) {
  const oldPrice = Number(oldPriceInput.replace(",", "."));
  const currentPrice = Number(currentPriceInput.replace(",", "."));

  if (!Number.isFinite(currentPrice)) {
    return {};
  }

  if (!Number.isFinite(oldPrice) || oldPrice <= currentPrice) {
    return { currentPrice };
  }

  const savings = oldPrice - currentPrice;
  const discountPercent = Math.round((savings / oldPrice) * 100);

  return {
    oldPrice,
    currentPrice,
    savings,
    discountPercent,
  };
}

function getToneLibrary(tone: Tone) {
  const libraries: Record<
    Tone,
    {
      opener: string[];
      urgency: string[];
      benefit: string[];
      cta: string[];
    }
  > = {
    urgente: {
      opener: ["Corre que baixou", "Achado liberado", "Oferta rápida"],
      urgency: ["antes que suba", "enquanto estiver disponível", "antes de acabar"],
      benefit: ["com ótimo custo-benefício", "para aproveitar agora", "com preço que chama clique"],
      cta: ["Clique e garanta", "Abra o link e pegue o seu", "Vai no link agora"],
    },
    persuasivo: {
      opener: ["Oferta que vale o clique", "Achado de respeito", "Promoção certeira"],
      urgency: ["por tempo limitado", "com chance real de acabar rápido", "com desconto que vale atenção"],
      benefit: ["para quem quer comprar melhor", "sem pagar mais por isso", "com ganho claro no bolso"],
      cta: ["Confira no link", "Veja a oferta completa", "Acesse e aproveite"],
    },
    direto: {
      opener: ["Preço bom no ar", "Produto com desconto", "Oferta objetiva"],
      urgency: ["hoje", "agora", "neste momento"],
      benefit: ["sem enrolação", "com valor enxuto", "para resolver rápido"],
      cta: ["Abrir link", "Ver oferta", "Comprar agora"],
    },
    premium: {
      opener: ["Seleção especial", "Oferta com cara de oportunidade", "Achado premium"],
      urgency: ["em condição limitada", "com janela curta de preço", "disponível por pouco tempo"],
      benefit: ["com visual e desempenho que entregam mais", "para um público que busca qualidade", "com percepção de compra inteligente"],
      cta: ["Descubra no link", "Acesse a seleção", "Garanta sua condição especial"],
    },
    casual: {
      opener: ["Olha esse achado", "Vale dar uma olhada", "Passando para avisar"],
      urgency: ["enquanto está nesse valor", "antes de mudar o preço", "enquanto ainda compensa"],
      benefit: ["para facilitar o dia a dia", "sem pesar tanto no bolso", "com boa chance de agradar"],
      cta: ["Dá uma olhada no link", "Confere aí", "Abre o link e vê"],
    },
  };

  return libraries[tone];
}

function maybeEmoji(useEmoji: boolean, value: string) {
  return useEmoji ? `${value} ` : "";
}

function chooseBySeed<T>(items: T[], seed: number) {
  return items[seed % items.length];
}

export function buildGeneration(
  formData: GeneratorFormData,
  seed = 0,
): { pieces: GeneratedPieces; metrics: ReturnType<typeof calculateMetrics> } {
  const metrics = calculateMetrics(formData.oldPrice, formData.currentPrice);
  const toneLib = getToneLibrary(formData.tone);
  const opener = chooseBySeed(toneLib.opener, seed);
  const urgency = chooseBySeed(toneLib.urgency, seed + 1);
  const benefit = chooseBySeed(toneLib.benefit, seed + 2);
  const cta = chooseBySeed(toneLib.cta, seed + 3);
  const emojiSale = maybeEmoji(formData.useEmoji, "🔥");
  const emojiMoney = maybeEmoji(formData.useEmoji, "💸");
  const emojiLink = maybeEmoji(formData.useEmoji, "👉");
  const currentPrice = formatMoney(metrics.currentPrice);
  const oldPrice = formatMoney(metrics.oldPrice);
  const savingsText =
    typeof metrics.savings === "number" ? `${formatMoney(metrics.savings)} de economia` : "";
  const discountText =
    typeof metrics.discountPercent === "number" ? `${metrics.discountPercent}% OFF` : "";
  const platformText = formData.platform === "Outra" ? "na loja indicada" : `na ${formData.platform}`;
  const audienceText = formData.audience ? `Perfeito para ${formData.audience}.` : "";
  const cleanDiscount = [discountText, savingsText].filter(Boolean).join(" | ");

  const title = `${opener}: ${formData.productName}${discountText ? ` com ${discountText}` : ""}`;
  const ctaText = `${emojiLink}${cta} ${platformText}: ${formData.productLink}`.trim();

  const whatsapp = [
    `${emojiSale}${opener}! ${formData.productName} saindo por ${currentPrice} ${platformText}.`,
    oldPrice ? `De ${oldPrice} por ${currentPrice}.` : "",
    cleanDiscount ? `${emojiMoney}${cleanDiscount}.` : "",
    `${benefit}, ${urgency}.`,
    audienceText,
    ctaText,
  ]
    .filter(Boolean)
    .join(" ");

  const instagram = [
    `${emojiSale}${formData.productName} entrou em destaque ${platformText}.`,
    oldPrice ? `Antes ${oldPrice}, agora ${currentPrice}.` : `Preço atual: ${currentPrice}.`,
    cleanDiscount ? `Tem ${cleanDiscount} para quem agir rápido.` : "",
    `${benefit} e conversa bem com um anúncio para ${formData.category.toLowerCase()}.`,
    audienceText,
    `${cta}. Link pronto para aproveitar.`,
  ]
    .filter(Boolean)
    .join(" ");

  const tiktok = [
    `${emojiSale}${formData.productName} por ${currentPrice}.`,
    discountText ? `${discountText} liberado.` : "",
    `${urgency}. ${cta}.`,
  ]
    .filter(Boolean)
    .join(" ");

  const telegram = [
    `${emojiSale}${title}`,
    `Categoria: ${formData.category}. Plataforma: ${formData.platform}.`,
    oldPrice ? `De ${oldPrice} por ${currentPrice}.` : `Preço atual: ${currentPrice}.`,
    cleanDiscount ? `Resumo da oferta: ${cleanDiscount}.` : "",
    `${benefit} e ${urgency}.`,
    ctaText,
  ]
    .filter(Boolean)
    .join("\n");

  const clean = [
    `${formData.productName} disponível por ${currentPrice} ${platformText}.`,
    oldPrice ? `Preço anterior: ${oldPrice}.` : "",
    cleanDiscount ? `Economia estimada: ${cleanDiscount}.` : "",
    audienceText,
    `${cta}.`,
  ]
    .filter(Boolean)
    .join(" ");

  const hashtagsBase = [
    formData.platform,
    formData.category,
    formData.productName,
    "oferta",
    "promocao",
    "achados",
  ]
    .map(slugify)
    .filter(Boolean)
    .map((item) => `#${item}`);

  const hashtags = Array.from(new Set(hashtagsBase)).slice(0, 8).join(" ");

  return {
    pieces: {
      whatsapp,
      instagram,
      tiktok,
      telegram,
      title,
      cta: ctaText,
      hashtags,
      clean,
    },
    metrics,
  };
}

export function bundlePieces(pieces: GeneratedPieces) {
  return [
    `WhatsApp:\n${pieces.whatsapp}`,
    `Instagram:\n${pieces.instagram}`,
    `TikTok:\n${pieces.tiktok}`,
    `Telegram:\n${pieces.telegram}`,
    `Título:\n${pieces.title}`,
    `CTA:\n${pieces.cta}`,
    `Hashtags:\n${pieces.hashtags}`,
    `Versão limpa:\n${pieces.clean}`,
  ].join("\n\n");
}
