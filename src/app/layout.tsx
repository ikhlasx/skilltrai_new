import type { Metadata } from "next";
import { Geist_Mono, Host_Grotesk } from "next/font/google";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

const hostGrotesk = Host_Grotesk({ subsets: ["latin"], variable: "--font-host" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const siteUrl = "https://skilltrai.com";
const title = "Skilltrai – Practical AI, IoT & Team Coaching for Business";
const description =
  "Skilltrai builds practical AI and IoT automation for growing businesses and personally coaches your team to use it. Book a free 45-minute AI audit.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Skilltrai",
  },
  description,
  keywords: [
    "Skilltrai",
    "AI automation for business",
    "AI consultant India",
    "industrial IoT",
    "WhatsApp automation",
    "AI training for employees",
    "AI audit",
  ],
  authors: [{ name: "Skilltrai", url: siteUrl }],
  creator: "Skilltrai",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Skilltrai",
    title,
    description,
    images: [
      {
        url: "/web-app-manifest-512x512.png",
        width: 512,
        height: 512,
        alt: "Skilltrai logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/web-app-manifest-512x512.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${hostGrotesk.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
