import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "./components/Navbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Madhurza Majumder Utsha | Scrollytelling Portfolio",
  description: "Software Engineering Student & Full-Stack Developer portfolio featuring smooth scroll-driven interactive experiences.",
  authors: [{ name: "Madhurza Majumder Utsha" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark no-scrollbar`}
      style={{ backgroundColor: "#050505" }}
    >
      <body className="min-h-full bg-[#050505] text-[#ededed] flex flex-col font-sans selection:bg-white selection:text-black antialiased overflow-x-hidden w-full">
        <Navbar />
        <main className="flex-1 flex flex-col w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
