// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YourBrand",
  description: "Modern homepage",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        {/* 크롬 자동 번역 방지 */}
        <meta name="google" content="notranslate" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
