import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { education, profile, social } from "@/data/resume";
import { SITE_URL } from "@/lib/site";

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_TITLE = `${profile.name} | Computer Science & Software Engineering`;
const SITE_DESCRIPTION =
  "Portfolio of Arnav Bhushan, a Computer Science student at University College Cork building software, AI and cloud-based systems.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Arnav Bhushan",
    "Software Engineer Intern",
    "Computer Science",
    "University College Cork",
    "portfolio",
    "full-stack",
    "digital genome",
  ],
  authors: [{ name: profile.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    url: SITE_URL,
  },
};

export const viewport: Viewport = {
  themeColor: "#03050a",
  width: "device-width",
  initialScale: 1,
};

/**
 * Person + WebSite structured data (schema.org, JSON-LD). Lets search
 * engines and LLM crawlers parse who this site is about and what it links
 * to without inferring it from prose — see also /llms.txt and robots.ts.
 */
function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: profile.name,
        jobTitle: profile.title,
        description: profile.summary,
        email: `mailto:${social.email}`,
        url: SITE_URL,
        sameAs: [social.linkedin],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: education.institution,
        },
      },
      {
        "@type": "WebSite",
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        author: { "@type": "Person", name: profile.name },
      },
    ],
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildStructuredData()).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
