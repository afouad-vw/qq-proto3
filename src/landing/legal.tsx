// Privacy and terms pages, rendered from the Draft for Counsel. They carry a draft banner and square
// brackets until counsel confirms them at onboarding (R-29); LEGAL_CONFIRMED=true removes the banner.
import { readFileSync } from "node:fs";
import path from "node:path";
import { marked } from "marked";

const draft = () => readFileSync(path.join(process.cwd(), "legal/privacy_and_terms_draft.md"), "utf8");

export function legalSection(which: "privacy" | "terms") {
  const t = draft();
  const start = t.indexOf(which === "privacy" ? "# Privacy page" : "# Terms page");
  const end = which === "privacy" ? t.indexOf("# Terms page") : t.indexOf("# Version history");
  const body = t.slice(start, end).replace(/^# .*\n/, "").replace(/^---\s*$/m, "");
  return marked.parse(body, { async: false }) as string;
}

/** The Arabic privacy page, drafted from the English draft; counsel confirms both and which governs. */
export function legalArabic() {
  return marked.parse(readFileSync(path.join(process.cwd(), "legal/privacy_ar_draft.md"), "utf8"), { async: false }) as string;
}

export function LegalPage({ title, html, arabic }: { title: string; html: string; arabic?: string }) {
  const confirmed = process.env.LEGAL_CONFIRMED === "true";
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <a href="/landing" className="text-sm underline">QuidQuo</a>
      {!confirmed && <p role="note" className="mt-4 rounded-md border border-hold p-3 text-sm">Draft for counsel. Not published until counsel confirms it at onboarding. Square brackets mark what counsel decides.{arabic ? " The Arabic text is a draft translation of the English draft; counsel confirms both, and which version governs." : ""}</p>}
      <h1 className="mt-6 font-display text-3xl">{title}</h1>
      <div className="legal mt-4" dangerouslySetInnerHTML={{ __html: html }} />
      {arabic && <section lang="ar" dir="rtl" aria-label="الخصوصية" className="mt-12 border-t border-border pt-8 text-right">
        <h2 className="font-display text-3xl">الخصوصية</h2>
        <div className="legal mt-4" dangerouslySetInnerHTML={{ __html: arabic }} />
      </section>}
    </main>
  );
}
