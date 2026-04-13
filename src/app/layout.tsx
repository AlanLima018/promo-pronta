import type { Metadata } from "next";
import { branding } from "@/lib/branding";
import "./globals.css";

const appName = process.env.NEXT_PUBLIC_APP_NAME ?? branding.name;

export const metadata: Metadata = {
  metadataBase: new URL(`https://${branding.domainSuggestion}`),
  title: `${appName} | Anuncios prontos para vender mais rapido`,
  description:
    "Crie textos prontos para WhatsApp, Instagram, TikTok e grupos de ofertas em segundos. Ideal para afiliados, lojistas e revendedores venderem mais sem depender de copywriter.",
  openGraph: {
    title: `${appName} | Anuncios prontos para vender mais rapido`,
    description:
      "Transforme dados simples do produto em anuncios prontos para copiar e colar.",
    url: `https://${branding.domainSuggestion}`,
    siteName: appName,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${appName} | Anuncios prontos para vender mais rapido`,
    description:
      "Anuncios automaticos para afiliados, pequenas lojas e grupos de ofertas.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
