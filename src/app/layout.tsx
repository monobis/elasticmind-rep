import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "sonner";

const geistSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://elasticmind.com.br";

export const viewport: Viewport = {
  themeColor: "#7c3aed",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:
      "Elasticmind — Soluções Digitais para Vender, Operar e Receber Melhor",
    template: "%s | Elasticmind",
  },
  description:
    "A Elasticmind desenvolve tecnologia aplicada ao negócio — automações, sistemas sob medida, canais de delivery próprios e soluções de cobrança para PMEs brasileiras.",
  keywords: [
    "soluções digitais",
    "automação de cobranças",
    "sistema de agendamento",
    "canal de delivery próprio",
    "software sob medida",
    "tecnologia para negócios",
    "elasticmind",
    "PME",
    "Brasil",
  ],
  authors: [{ name: "Elasticmind", url: BASE_URL }],
  creator: "Elasticmind",
  publisher: "Elasticmind",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: BASE_URL,
    siteName: "Elasticmind",
    title:
      "Elasticmind — Soluções Digitais para Vender, Operar e Receber Melhor",
    description:
      "Automações, sistemas sob medida e canais próprios para PMEs brasileiras crescerem com tecnologia.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Elasticmind — Soluções Digitais",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elasticmind — Soluções Digitais",
    description:
      "Automações, sistemas sob medida e canais próprios para PMEs brasileiras.",
    images: ["/og-image.png"],
    creator: "@elasticmind",
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            richColors
            toastOptions={{ duration: 4000 }}
          />
        </Providers>
      </body>
    </html>
  );
}
