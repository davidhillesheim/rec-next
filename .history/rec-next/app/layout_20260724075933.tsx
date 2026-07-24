import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
      <head>
                <style>
          body { font-family: Inter, sans-serif; }
          .mono { font-family: "Roboto Mono", monospace; }
        </style>
      </head>
      <body className="min-h-screen bg-zinc-100 text-zinc-900">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
