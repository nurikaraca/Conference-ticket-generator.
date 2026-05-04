import type { Metadata } from "next";
import { Inconsolata } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Conference Ticket Generator",
  description: "Generate your conference ticket",
};

const inconsolata = Inconsolata({
  subsets: ["latin"],
  variable: "--font-inconsolata",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inconsolata.variable}>
      <body className="min-h-screen bg-neutral-900 font-mono text-white">
        {children}
      </body>
    </html>
  );
}
