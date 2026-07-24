import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";

  <style>
    body { font-family: Inter, sans-serif; }
    .mono { font-family: "Roboto Mono", monospace; }
  </style>

export const metadata: Metadata = {
  title: "WEG Almoxarifado"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-zinc-100 text-zinc-900">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
