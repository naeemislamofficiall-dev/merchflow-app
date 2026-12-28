export type ReplyLink = { label: string; href: string };
export type Reply = { text: string; links?: ReplyLink[] };

type Topic = { keywords: string[]; reply: Reply };

const topics: Topic[] = [
  {
    keywords: ["login", "log in", "password", "upstash", "redis", "2fa", "sign in"],
    reply: {
      text: `Login usually fails because the app cannot reach its services.
1. Open .env.local and check UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN. They must match your Upstash database.
2. Check DATABASE_URL in .env. Your Supabase project must be Active, not paused.
3. Stop the dev server (Ctrl+C) and run npm run dev again. Env changes need a restart.
4. Use admin@merchflow.local and your password. If 2FA is on, enter the 6-digit code or a backup code.`,
      links: [{ label: "Login page", href: "/login" }],
    },
  },
  {
    keywords: ["setup", "set up", "set it up", "install", "getting started"],
    reply: {
      text: `Local setup, step by step:
1. Run: npm install
2. Create a .env file with DATABASE_URL (your Supabase PostgreSQL URL). Never commit it to GitHub.
3. Run: npx prisma generate
4. Run once: npx tsx scripts/create-admin.ts (then seed-permissions, seed-currency, seed-rate)
5. Run: npm run dev
6. Open http://localhost:3000 and log in.`,
    },
  },
  {
    keywords: ["demo", "sample data", "dummy"],
    reply: {
      text: `Demo data gives you realistic records to explore.
Load: npx tsx prisma/seed-demo.ts
Wipe and reload: npx tsx prisma/seed-demo.ts --reset
The seed only touches records whose number starts with SEED-.`,
    },
  },
  {
    keywords: ["ai", "insight", "insights", "risk", "brief"],
    reply: {
      text: `AI insights is rule-based, not a language model. It gives each active order a risk score (HIGH, MEDIUM, LOW) from TNA delays, supplier delays, production progress and failed inspections. It also shows a management brief. No external AI service is called.`,
      links: [{ label: "AI insights", href: "/ai" }],
    },
  },
  {
    keywords: ["page", "pages", "module", "modules", "menu", "sidebar", "feature", "features"],
    reply: {
      text: `Main areas of MERCHFLOW:
- Dashboard: live factory summary
- Merchandising: buyers, styles, samples, orders, T&A, costing, BOM
- Procurement: material planning, purchase orders, goods receipt
- Production: production orders, cutting, sewing, finishing
- Quality: inspections, AQL, defects
- Shipments and export documents
- Finance: payables, receivables, expenses
- Reports & Analytics and AI insights
Use the sidebar to open any of them.`,
      links: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Orders", href: "/orders" },
        { label: "Purchase orders", href: "/purchase-orders" },
        { label: "Production", href: "/production-orders" },
        { label: "Quality", href: "/quality/inspections" },
        { label: "Reports", href: "/analytics" },
      ],
    },
  },
  {
    keywords: ["error", "errors", "problem", "issue", "broken", "failed", "not working", "crash"],
    reply: {
      text: `Check these in order:
1. Terminal: read the first red error line from npm run dev.
2. .env and .env.local: values exist and are correct.
3. Supabase: project is Active, not paused.
4. Restart the dev server after changing any env value.
5. Browser console: WebGL warnings are harmless and do not block the app.`,
    },
  },
  {
    keywords: ["first", "start here", "next step", "where to start", "begin"],
    reply: {
      text: `Suggested order:
1. Finish local setup and log in.
2. Load demo data so the screens have records.
3. Walk through Dashboard, then Orders, to see how one order connects everything.
4. Check Reports & Analytics and AI insights.
5. Read the README on GitHub for the full module list.`,
      links: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Orders", href: "/orders" },
      ],
    },
  },
  {
    keywords: ["merchflow", "overview", "project", "about", "explain"],
    reply: {
      text: `MERCHFLOW is an ERP (business management system) for garment and textile factories, built for Bangladeshi export factories. Every record links to one order: buyer, style, sample, costing, purchasing, production, quality, shipment and invoice. Data is entered once and reused everywhere.
Stack: Next.js, React, TypeScript, Prisma, PostgreSQL (Supabase), Tailwind.`,
    },
  },
];

const fallback: Reply = {
  text: `I am not sure about that yet. I can help with: setup, login, pages and modules, AI insights, demo data, errors, and the first steps. Try a quick question below.`,
};

export const QUICK_QUESTIONS = [
  "What is MERCHFLOW?",
  "How do I set it up?",
  "Login is not working",
  "Which pages exist?",
  "What is AI insights?",
  "What should I do first?",
];

// Single words must match a whole word (so "ai" does not match "email").
function matches(question: string, keyword: string) {
  if (keyword.includes(" ")) return question.includes(keyword);
  return question.split(/[^a-z0-9]+/).includes(keyword);
}

export function getReply(input: string): Reply {
  const q = input.toLowerCase();
  const topic = topics.find((t) => t.keywords.some((k) => matches(q, k)));
  return topic ? topic.reply : fallback;
}
