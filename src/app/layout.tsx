import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jslab-console.vercel.app"),
  verification: {
    google: "caJFDD9AeblLtj9TE8k1qaiyijMlNPld7xbGZ47XL04",
  },
  title: {
    default: "JSLab – Free Online JavaScript Editor & Compiler (JS Lab)",
    template: "%s | JSLab",
  },
  description:
    "JSLab (JS Lab) is a free online JavaScript editor and runner. Write JavaScript code in your browser, hit Run, and see console output instantly. No setup, no install — perfect for practice and interviews.",
  keywords: [
    "JSLab",
    "JS Lab",
    "jslab",
    "js lab console",
    "jslab console",
    "js lab console",
    "javascript online editor",
    "online javascript compiler",
    "javascript playground",
    "run javascript online",
    "javascript code runner",
    "browser javascript ide",
    "console.log online",
    "javascript interview practice",
  ],
  applicationName: "JSLab",
  authors: [{ name: "JSLab" }],
  creator: "JSLab",
  openGraph: {
    type: "website",
    siteName: "JSLab",
    title: "JSLab – Free Online JavaScript Editor & Runner",
    description:
      "Write and run JavaScript instantly in your browser with JSLab (JS Lab). A fast, minimal online JavaScript playground with live console output.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "JSLab – Free Online JavaScript Editor & Runner",
    description:
      "Write and run JavaScript instantly in your browser with JSLab (JS Lab).",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "JSLab",
  alternateName: "JS Lab",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  url: "https://jslab-console.vercel.app",
  description:
    "JSLab is a free online JavaScript editor and runner. Write JavaScript code in your browser and see console output instantly.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  browserRequirements: "Requires JavaScript",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}



