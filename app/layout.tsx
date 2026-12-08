import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Yoseph Getahun | Full Stack Developer",
    template: "%s | Yoseph Getahun",
  },
  description:
    "Full Stack Developer building scalable systems across fintech, media, healthtech, and more — Node.js, TypeScript, Go, React, Flutter.",
  metadataBase: new URL("https://yosephgetahun.example"),
  openGraph: {
    title: "Yoseph Getahun | Full Stack Developer",
    description:
      "Production systems, secure delivery, and measurable outcomes. Portfolio of Yoseph Getahun.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yoseph Getahun | Full Stack Developer",
    description:
      "Full Stack Developer — scalable APIs, mobile clients, cloud delivery.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
