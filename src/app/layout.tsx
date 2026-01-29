import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BizLevel — бизнес как навыки",
  description:
    "BizLevel — мобильное приложение для предпринимателей: короткие уровни, практика и инструменты внедрения. Прокачка бизнес-навыков шаг за шагом.",
  metadataBase: new URL("https://bizlevel.app"),
  openGraph: {
    title: "BizLevel — бизнес как навыки",
    description:
      "Короткие уровни, практика и инструменты внедрения. Прокачка бизнес-навыков шаг за шагом.",
    url: "https://bizlevel.app",
    siteName: "BizLevel",
    images: ["/og-image.svg"],
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${inter.variable} bg-surface text-text antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
