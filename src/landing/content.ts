// Landing page copy, built to the Landing Page Brief (section by section).
// Copy here is direction: the Strategy and Narrative workstream writes the final words.
// Every claim maps to a prototype screen in the claims ledger (CLAIMS below).

export const STAGES = ["No idea yet", "Idea", "Building", "Traction or raising"] as const;
export type Stage = (typeof STAGES)[number];

export const HERO = {
  descriptor: "Private markets, run with agents.",
  headline: "Capital formation, run with your own specialised team of AI agents.",
  support:
    "From no idea yet to a closed round and beyond: Aether and nine agents start where you are, show you what an investor will see, fix it with you, and keep your venture moving every day, raising or not. You confirm every step.",
  question: "Where are you today?",
  small: "Closed beta. Investors join in the next release.",
};

export const WHAT_IS = {
  lines: [
    "Something given for something received: a fair exchange, where each side sees what it gives and what it gets.",
    "Let's QuidQuo: let's do this in the open, both sides confirming, on the record.",
  ],
  close: "Fair value, both ways.",
  signed: "The QuidQuo team",
};

export const HOW = [
  { title: "Start free", text: "Tell Aether where you are and share what you have. A free Know Your Venture assessment, shaped to your stage, ends with your team preview: each recommended agent's first three tasks, drafted." },
  { title: "Choose your team", text: "Staffing recommends the agents your venture needs. You decide, and your team forms: the agents join one by one, each carrying its first three tasks." },
  { title: "Work together, every day", text: "Your team picks up where you are. You confirm every step that matters.",
    parts: [
      { label: "Shaping the idea", stages: ["No idea yet", "Idea"] },
      { label: "Building the venture", stages: ["Building"] },
      { label: "Raising with a sealed data room", stages: ["Traction or raising"] },
      { label: "Keeping your holders close after the close", stages: ["Traction or raising"] },
    ] },
];

export const TEAM = [
  ["Identity", "Keeps your team, roles and access current"],
  ["Assessment", "Shows what moved when new evidence arrives"],
  ["Staffing", "Grows the team with the venture, and says when capacity runs low"],
  ["Build", "Keeps your plan, documents and connected tools in step"],
  ["Deal Flow", "Keeps investor relationships warm, and comes back to \u201cnot yet\u201d at the right moment"],
  ["Deal Terms", "Reads every term sheet, and shows what it does to your ownership"],
  ["Investor Relations", "Keeps the momentum with your holders, through to the next round"],
  ["Market", "Keeps you on top of your market, and why each change matters"],
  ["Presence", "Turns progress into posts and founder letters, for your venture's brand and yours"],
] as const;

export const CHANGES = [
  ["Material rebuilt for every raise", "One record every document draws from"],
  ["A deck, a model and a data room that disagree", "Change one, and the rest follow"],
  ["A readiness read nobody can check", "Every score traced to evidence, sealed and checkable"],
  ["Pitching before you know what an investor will find", "Knowing first, and fixing it"],
  ["Tools opened once per raise", "A team that briefs you every morning and keeps going between rounds"],
] as const;

export const ROLES = ["A founder", "A programme or accelerator", "An adviser or consultant", "An organisation with several ventures", "An investor (we'll tell you when we open)"] as const;
export type Role = (typeof ROLES)[number];

export const WHO = [
  ["Founders, first raise or next", "From no idea yet to your next round, with a team that stays with you between raises", "A founder"],
  ["Programmes and accelerators", "The same standard of investment case for every founder in your cohort, and you stay close to them after the programme, on the access they give you", "A programme or accelerator"],
  ["Advisers and consultants", "Work inside your clients' ventures, on the access they give you, with one login", "An adviser or consultant"],
  ["Organisations with several ventures", "Each venture with its own team at work, its record kept apart", "An organisation with several ventures"],
  ["Investors", "You join in the next release", "An investor (we'll tell you when we open)"],
] as const;

/** Six set questions, sample answers. Static text: no model call. Ordered by the visitor's starting point. */
export const ASK: { q: string; a: string; first: Stage[] }[] = [
  { q: "I have an idea, or none yet. Where do I start?", first: ["No idea yet", "Idea"],
    a: "Start with the free assessment. Tell Aether where you are, even with no idea yet, and it shapes the read to your stage: what you bring, what a venture needs next, and the first tasks your team would take on. Nothing runs until you choose a team." },
  { q: "Am I ready to raise?", first: ["Traction or raising"],
    a: "The assessment reads your own documents against what investors look for at your stage, scores what the evidence supports, and holds back what it can't yet judge. If you're not ready, it says what would get you there." },
  { q: "What will an investor find first?", first: ["Building", "Traction or raising"],
    a: "Your Finding: the one specific issue in your own documents an investor is most likely to raise, with the evidence behind it, what would change it, and each line marked as your own material or a public source." },
  { q: "What does my team do between raises?", first: ["Building"],
    a: "It keeps your venture moving. Aether briefs you every morning; Market watches your market; Build keeps your plan and documents in step; Investor Relations keeps your holders close. Anything that matters waits for you." },
  { q: "What does it cost to start?", first: [],
    a: "The assessment is free, for every venture at every stage. The team you staff follows from what it finds, and you choose it. A team starts from $79 a month. Adding people to your team is always free, and founding members in the closed beta pay nothing while it runs." },
  { q: "Who sees my data?", first: [],
    a: "You and the people you add, with the access you give them. Investors see only the sections you share, by a link to their email, with no account needed, and you can cut their access in one click. We never use your venture's work to improve our agents unless you say yes." },
];

export const DEFINITIONS: Record<string, string> = {
  "capital formation": "Raising money for a venture from investors.",
  venture: "A young company taking something new to market, even before there is an idea.",
  "private markets": "Companies whose shares are not on a stock exchange.",
  "data room": "The documents an investor reads before deciding.",
  Finding: "A specific issue in your own documents, with the evidence behind it.",
};

export const JOIN = {
  intro: "A small group of founders, and the programmes and advisers around them, chosen for variety. They bring real documents and a short interview, and shape the product and the team that will work with them. Once you're in, your first morning briefing arrives the next day.",
  close: "Let's QuidQuo",
};

/** The notice under each button, and the news opt-in, in English and Arabic (consent in Arabic, per the regulator's guidance). */
export const NOTICE = {
  en: "We use your details only to review your request and reply. QuidQuo holds them.",
  ar: "نستخدم بياناتك فقط لمراجعة طلبك والرد عليك. تحتفظ QuidQuo بهذه البيانات.",
  link: { en: "Privacy", ar: "الخصوصية" },
};
export const NEWS_OPTIN = {
  en: "Send me news from QuidQuo. Optional; you can stop it at any time.",
  ar: "أرسلوا لي أخبار QuidQuo. اختياري، ويمكنك إيقافه في أي وقت.",
};

export const FOOTER = {
  lines: ["Fair value, both ways.", "Every exchange, in the open.", "Every exchange, on the record."],
  email: "hello@quidquo.com",
  place: "QuidQuo, Cairo",
  /** Set at deploy (docs/DEPLOY.md). A link without an address is shown as text, never as a dead link. */
  social: [
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL },
    { label: "The founders' posts and sessions", href: process.env.NEXT_PUBLIC_FOUNDERS_URL },
  ],
};

/** The claims ledger: every claim on the page, and the prototype screen that proves it. */
export const CLAIMS: [string, string][] = [
  ["Start where you are, from no idea yet; a free assessment shaped to your stage, ending with your team preview", "S3, S4"],
  ["Staffing recommends; you decide; your team forms", "S5, S6"],
  ["A morning briefing, and real-time when it matters", "S7"],
  ["Agents hand work to each other; every handoff shows", "S8"],
  ["Talk to Aether, or straight to the agent you need", "S9"],
  ["Anything that matters waits for you", "S8"],
  ["One record every document draws from; change one, and the rest follow", "S10"],
  ["A sealed data room; investors need no account; access cut in one click", "S11, S12"],
  ["Reads every term sheet, and shows what it does to your ownership", "S11"],
  ["Every score traced to evidence, sealed and checkable", "S4, S13"],
  ["Keeps your holders close after the close", "S14"],
  ["Keeps you on top of your market; turns progress into posts", "S15"],
  ["Bring your adviser, free, with the access you choose; one login", "S1, S16"],
];
