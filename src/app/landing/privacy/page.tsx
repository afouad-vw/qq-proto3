import { LegalPage, legalArabic, legalSection } from "@/landing/legal";
export const dynamic = "force-static"; // rendered at build from the drafts in legal/
export const metadata = { title: "Privacy · QuidQuo", robots: { index: false } };
export default function Page() { return <LegalPage title="Privacy" html={legalSection("privacy")} arabic={legalArabic()} />; }
