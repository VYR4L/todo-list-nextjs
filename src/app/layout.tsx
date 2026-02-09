import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeRegistry } from "@/theme";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Todo List - MVVM Architecture",
  description: "Modern todo list app built with Next.js 15, TypeScript, Material UI, following MVVM and Atomic Design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
