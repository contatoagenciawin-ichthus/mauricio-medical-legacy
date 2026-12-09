import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SecurityAlert } from "@/components/security-alert";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gazottogastro.com.br"), // ajuste se necessário
  title: {
    default: "Dr. Maurício Gazotto | Medicina • Experiência • Humanidade",
    template: "%s | Dr. Maurício Gazotto",
  },
  description:
    "Espaço autoral do Dr. Maurício Gazotto: reflexões sobre saúde, prevenção, envelhecimento e prática clínica com mais de quatro décadas de experiência.",
  keywords: [
    "Dr. Maurício Gazotto",
    "Gastroenterologia",
    "Americana SP",
    "Medicina",
    "Prevenção",
    "Saúde",
  ],
  openGraph: {
    title: "Dr. Maurício Gazotto",
    description:
      "Medicina com experiência, clareza e humanidade. Artigos e reflexões clínicas.",
    url: "https://gazottogastro.com.br",
    siteName: "Dr. Maurício Gazotto",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${lato.variable}`}
    >
      <body className="font-sans antialiased bg-white text-[#0E2A45]">
        <Navbar />
        <div className="pt-20">
          <SecurityAlert />
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
