import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

const siteUrl = "https://skilltrai.com";
const title = "Skilltrai – Train, Earn & Freelance";
const description =
  "We cultivate 21st-century technology skills among youth and guide them to become expert freelancers and professional trainers, empowering them to learn, earn, and lead in an AI-first future.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Skilltrai",
  },
  description,
  keywords: [
    "Skilltrai",
    "freelancing training",
    "AI skills",
    "youth tech education",
    "earn online",
    "digital skills",
    "professional trainers",
    "train and earn",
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
    <html lang="en">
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
