import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { siteConfig } from "@/app/lib/content";
import "./styles/main.scss";

export const metadata: Metadata = {
  title: `${siteConfig.name}  ${siteConfig.tagline}`,
  description: siteConfig.description,
  icons: { icon: siteConfig.logo }, // ícone da aba do navegador
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  );
}