import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { site } from "@/data/site";
import Providers from "@/components/Providers";
import Companion from "@/components/Companion";
import Intro from "@/components/Intro";
import CursorRing from "@/components/CursorRing";
import Hud from "@/components/Hud";
import PageCurtain from "@/components/PageCurtain";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Display serif for the "page" view headlines (files live in app/fonts).
const serif = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

const description =
  "Portfolio of Shazidul Islam Dipon, a CSE undergraduate at AIUB building backend and web skills with Node.js, PostgreSQL and React. Interested in security, software quality and AI/ML.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url.endsWith("/") ? site.url : `${site.url}/`),
  title: {
    default: `${site.name} | Backend & Web Developer (CSE Student)`,
    template: `%s | ${site.name}`,
  },
  description,
  openGraph: {
    type: "website",
    title: `${site.name} | Backend & Web Developer (CSE Student)`,
    description,
    siteName: site.name,
    url: site.url,
  },
  twitter: { card: "summary", title: site.name, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0d10" },
    { media: "(prefers-color-scheme: light)", color: "#eceff6" },
  ],
};

// Runs before first paint so the page never flashes the wrong view.
// Order: saved choice -> system preference (dark = source) -> page.
const viewScript = `(function(){try{var v=localStorage.getItem('view');if(v!=='page'&&v!=='source'){v=window.matchMedia('(prefers-color-scheme: dark)').matches?'source':'page'}document.documentElement.dataset.view=v}catch(e){document.documentElement.dataset.view='page'}})()`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Computer Science & Engineering Student",
  alumniOf: { "@type": "CollegeOrUniversity", name: site.university },
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  sameAs: [site.links.github, site.links.linkedin, site.links.facebook],
};

// Show the boot intro once per session, only on the home page, never for reduced motion or deep links.
const introScript = `(function(){try{var d=document.documentElement;if(/\\/projects\\//.test(location.pathname)||location.hash||sessionStorage.getItem('intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.setAttribute('data-intro','')}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-view="page"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${serif.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: viewScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="paper flex min-h-screen flex-col">
        <a
          href="#main"
          className="bg-accent text-accent-fg sr-only rounded-md px-4 py-2 font-medium focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          Skip to content
        </a>
        <Intro />
        <CursorRing />
        <Hud />
        <PageCurtain />
        <Providers>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <Companion />
        </Providers>
      </body>
    </html>
  );
}
