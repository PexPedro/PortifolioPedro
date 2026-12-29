import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Pedro Ribeiro — Video Editor for YouTube Creators",
  description:
    "Minimalist video editing portfolio by Pedro Ribeiro. High-retention Long-form and Short-form edits for YouTube creators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-zinc-950 text-zinc-100 selection:bg-zinc-100 selection:text-zinc-950">
        {children}
      </body>
    </html>
  );
}