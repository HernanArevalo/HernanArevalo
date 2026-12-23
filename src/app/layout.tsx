import { Metadata, Viewport } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { githubURL, linkedinURL } from "@/constants/socials";

const fontText = localFont({ src: "../fonts/inter-latin.woff2", weight: "100 900", variable: "--font-text" });
const fontDisplay = localFont({ src: "../fonts/syne-latin.woff2", weight: "400 800", variable: "--font-display" });

const siteUrl = "https://hernanarevalo.com.ar";
const title = "Hernán Arévalo | AI Automation Engineer & Fullstack Developer";
const description =
  "AI Automation Engineer and Fullstack Developer in Córdoba, Argentina. I build n8n workflows, AI and API integrations, and internal tools with TypeScript, Next.js and PostgreSQL.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  icons: {
    icon: "/favicon-new.ico",
    shortcut: "/favicon-32x32-new.png",
    apple: "/apple-touch-icon-new.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Hernán Arévalo Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hernán Arévalo",
  jobTitle: "AI Automation Engineer",
  url: siteUrl,
  sameAs: [githubURL, linkedinURL],
  address: { "@type": "PostalAddress", addressLocality: "Córdoba", addressCountry: "AR" },
  knowsAbout: ["n8n", "AI integrations", "Workflow automation", "TypeScript", "Next.js", "Node.js", "PostgreSQL"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fontText.variable} ${fontDisplay.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
