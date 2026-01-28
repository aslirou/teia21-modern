import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.teia21.org.br'),
  title: "Instituto Teia 21 | Inclusao e Desenvolvimento",
  description: "O Instituto Teia 21 promove a inclusao e o desenvolvimento integral de pessoas com Sindrome de Down, criando oportunidades para uma vida plena e autonoma.",
  keywords: ["sindrome de down", "inclusao", "ong", "instituto", "teia21", "desenvolvimento", "capacitacao"],
  authors: [{ name: "Instituto Teia 21" }],
  creator: "Instituto Teia 21",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://www.teia21.org.br",
    siteName: "Instituto Teia 21",
    title: "Instituto Teia 21 | Inclusao e Desenvolvimento",
    description: "Promovendo a inclusao e o desenvolvimento de pessoas com Sindrome de Down",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Instituto Teia 21",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Instituto Teia 21 | Inclusao e Desenvolvimento",
    description: "Promovendo a inclusao e o desenvolvimento de pessoas com Sindrome de Down",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
