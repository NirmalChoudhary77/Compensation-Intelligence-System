import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CompIntel - Indian Tech Compensation Explorer",
  description: "Explore tech compensation packages across Indian software companies, startups, and engineering hubs dynamically by standardized levels and tiers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#050505] text-slate-100 selection:bg-red-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
