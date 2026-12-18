// "How we handle your data": a short page in plain words, drawn only from the privacy draft.
export const dynamic = "force-static"; // rendered at build from the drafts in legal/
import { LegalPage } from "@/landing/legal";
export const metadata = { title: "How we handle your data · QuidQuo", robots: { index: false } };
const html = `
<ul>
<li>We ask only what we need to review your request and reply: your work email, who you are and your stage, then a few screening questions.</li>
<li>Your request stays in QuidQuo's own admin system, kept apart from the product. Nothing from it enters the product unless you are invited and sign up.</li>
<li>Your request and any interview you book are stored in Egypt. Our replies pass through one email provider, under an agreement that it does not train on or keep your data beyond what sending needs.</li>
<li>We send news only if you tick the box for it, and you can stop it at any time.</li>
<li>You can ask us what we hold, to correct it, or to delete it: write to hello@quidquo.com.</li>
<li>This website asks no AI model about you: its answers are written in advance.</li>
</ul>
<p>The full detail is on the <a href="/landing/privacy">privacy page</a>.</p>`;
export default function Page() { return <LegalPage title="How we handle your data" html={html} />; }
