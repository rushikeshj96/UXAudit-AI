import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "UXAudit AI — Professional UX Audits in Seconds",
  description:
    "Upload any screenshot and receive detailed UX, accessibility, usability, and conversion recommendations instantly. AI-powered UX audit platform for designers, developers, and product teams.",
  keywords: ["UX audit", "AI UX", "accessibility audit", "conversion optimization", "UI audit"],
  openGraph: {
    title: "UXAudit AI — Professional UX Audits in Seconds",
    description: "AI-powered UX audits for designers, developers, and product teams.",
    type: "website",
    url: "https://uxaudit.ai",
  },
  twitter: {
    card: "summary_large_image",
    title: "UXAudit AI",
    description: "Professional UX audits powered by AI. Instant results.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
        <body className="min-h-screen bg-background text-foreground antialiased">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
