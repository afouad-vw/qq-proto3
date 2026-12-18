import { LegalPage, legalSection } from "@/landing/legal";
export const dynamic = "force-static"; // rendered at build from the drafts in legal/
export const metadata = { title: "Terms · QuidQuo", robots: { index: false } };
export default function Page() { return <LegalPage title="Terms" html={legalSection("terms")} />; }
