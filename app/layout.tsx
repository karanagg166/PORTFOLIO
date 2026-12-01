import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL, SOCIAL_LINKS } from "@/lib/site";

const font = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  display: 'swap',
  preload: true,
  variable: '--font-jakarta',
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: "Karan Aggarwal Portfolio",
  authors: [{ name: "Karan Aggarwal", url: SOCIAL_LINKS.github }],
  creator: "Karan Aggarwal",
  keywords: [
    "Karan Aggarwal",
    "AI Engineer",
    "Backend Engineer",
    "Agentic AI",
    "LangGraph",
    "RAG",
    "FastAPI",
    "PostgreSQL",
    "Next.js",
    "IIITDM Jabalpur",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Karan Aggarwal",
    firstName: "Karan",
    lastName: "Aggarwal",
    images: [{ url: '/favicon-512x512.png', width: 512, height: 512, alt: 'Karan Aggarwal' }],
  },
  twitter: {
    card: 'summary',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/favicon-512x512.png'],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Karan Aggarwal",
  url: SITE_URL,
  jobTitle: "AI & Backend Engineer",
  email: "mailto:aggarwalkaran241@gmail.com",
  alumniOf: { "@type": "CollegeOrUniversity", name: "PDPM IIITDM Jabalpur" },
  knowsAbout: ["Agentic AI", "LangGraph", "Retrieval-Augmented Generation", "FastAPI", "PostgreSQL", "Redis", "Next.js"],
  sameAs: Object.values(SOCIAL_LINKS),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          // Static, trusted content; `<` is escaped so the JSON can't close the tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className={font.className}>
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
