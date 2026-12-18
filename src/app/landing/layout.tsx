import type { Metadata } from "next";
import { ASK } from "@/landing/content";

export const metadata: Metadata = {
  title: "QuidQuo: capital formation, run with your own specialised team of AI agents",
  description: "From no idea yet to a closed round and beyond: Aether and nine agents start where you are, show you what an investor will see, fix it with you, and keep your venture moving every day. Closed beta.",
  openGraph: { title: "QuidQuo", description: "Capital formation, run with your own specialised team of AI agents.", type: "website" },
  twitter: { card: "summary_large_image", title: "QuidQuo", description: "Capital formation, run with your own specialised team of AI agents." },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")),
  // Indexed only at launch: the landing site, once counsel has confirmed the privacy and terms pages.
  robots: process.env.SITE_MODE === "landing" && process.env.LEGAL_CONFIRMED === "true" ? { index: true, follow: true } : { index: false, follow: false },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "QuidQuo", email: "hello@quidquo.com", address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" } },
    { "@type": "FAQPage", mainEntity: ASK.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) },
  ],
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
