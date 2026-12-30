import type { Metadata } from "next";
import { Poppins, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import ChatBot from "@/components/chat/ChatBot";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["800", "900"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic", "normal"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pitamber Singh | Data Science & Software Engineering Student",
  description: "B.Tech Data Science student at NIET building data science, AI, and full-stack software projects.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Pitamber Singh | Data Science & Software Engineering Student",
    description: "B.Tech Data Science student at NIET building data science, AI, and full-stack software projects.",
    url: "https://pitamber.site",
    siteName: "Pitamber Singh",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://pitamber.site/media/img/og_preview.jpg",
        width: 1200,
        height: 630,
        alt: "Pitamber Singh — Data Science & Software Engineering Student",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pitamber Singh | Data Science & Software Engineering Student",
    description: "B.Tech Data Science student at NIET building data science, AI, and full-stack software projects.",
    images: ["https://pitamber.site/media/img/og_preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${playfair.variable} ${inter.variable} antialiased`}
    >
      <body className="bg-background text-foreground font-inter">
        {children}
        <ChatBot />
      </body>
    </html>
  );
}
