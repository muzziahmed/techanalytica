import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TechAnalytica - Find the Perfect Software for Your Business",
  description: "Compare 10,000+ software products with real user reviews, expert insights, and side-by-side comparisons. Make better software decisions with TechAnalytica.",
  keywords: ["software reviews", "software comparison", "business software", "SaaS", "software recommendations"],
};

import { Providers } from "@/components/providers";

// ... (imports)

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} antialiased font-sans`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
