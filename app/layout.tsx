import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { siteConfig } from "@/app/lib/content";
import "./styles/main.scss";
import "./globals.css"; // Tailwind: sai na etapa S7

export const metadata: Metadata = {
  title: `${siteConfig.name}  ${siteConfig.tagline}`,
  description: siteConfig.description,
  icons: { icon: siteConfig.logo }, // ícone da aba do navegador
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${GeistSans.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}