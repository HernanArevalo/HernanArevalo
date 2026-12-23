import { Metadata, Viewport } from "next";
import "./globals.css";
import { Syne } from "next/font/google";
import { githubURL, linkedinURL } from "@/constants/socials";

const fontSyne = Syne({ subsets: ["latin"] });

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
    <html lang="en">
      <body className={fontSyne.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
