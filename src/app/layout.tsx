import type { Metadata, Viewport } from "next";
import { social, education } from "@/data/resume";
import { IS_PREVIEW, SITE_URL, socialImage } from "@/lib/site";
import SiteHeader from "@/components/v2/SiteHeader";
import { Mark, Arrow } from "@/components/v2/Mark";
import "./globals.css";

const title = "Arnav Bhushan — Software Engineer & Creative Developer";
const description = "Selected software projects, interactive experiments and photography by Arnav Bhushan, an independent developer and computer science student in Cork, Ireland.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s · Arnav Bhushan" },
  description,
  authors: [{ name: "Arnav Bhushan" }],
  alternates: { canonical: "/" },
  robots: IS_PREVIEW ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: { type: "website", siteName: "Arnav Bhushan", title, description, url: "/", images: [{ url: socialImage("/portfolio-cover.jpg"), width: 1200, height: 630, alt: "Arnav Bhushan's portfolio and algorithmic fold study" }] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage("/portfolio-cover.jpg")] },
};

export const viewport: Viewport = { themeColor: "#151613", width: "device-width", initialScale: 1 };

const graph = {
  "@context": "https://schema.org", "@graph": [
    { "@type": "Person", "@id": SITE_URL + "/#arnav", name: "Arnav Bhushan", jobTitle: "Software Engineer", url: SITE_URL, sameAs: [social.linkedin, "https://github.com/arnav30000"], affiliation: { "@type": "CollegeOrUniversity", name: education.institution } },
    { "@type": "WebSite", url: SITE_URL, name: "Arnav Bhushan", author: { "@id": SITE_URL + "/#arnav" } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><style>{"@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }"}</style><link rel="preload" href="/type/dmsans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head>
      <body id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
        <a className="skip-link" href="#content-start">Skip to content</a>
        <SiteHeader />
        <div id="content-start" tabIndex={-1}>{children}</div>
        <footer className="colophon"><div className="shell colophon-inner">
          <a href="/" aria-label="Arnav Bhushan, homepage"><Mark /> <span>Arnav Bhushan</span></a>
          <span className="folio-edition">Independent portfolio · Vol. 02</span>
          <a href="#top">Back to top <span className="up-arrow"><Arrow direction="down" /></span></a>
        </div></footer>
      </body>
    </html>
  );
}
