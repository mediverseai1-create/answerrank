export const features = [
  { slug: "answer-insights", name: "Answer Insights", blurb: "See how AI engines describe your brand and category.", body: "AnswerRank runs your tracked questions through AI engines on a schedule, then records whether your brand appears, where it ranks among competitors and which sources are cited." },
  { slug: "prompt-volumes", name: "Prompt Volumes", blurb: "Learn which questions people actually ask AI.", body: "Group the questions that matter to your market, track them over time and prioritise the ones where you are missing from the answer." },
  { slug: "marketer", name: "AI Marketer", blurb: "A teammate that drafts the work worth doing.", body: "The AI Marketer reads your brand context and your visibility gaps, then drafts content and recommendations for your review. Nothing is published without your approval." },
  { slug: "context-manager", name: "Context Manager", blurb: "One living source of truth for your brand.", body: "Store positioning, audiences, competitors and offerings once. Every AI draft and analysis is grounded in this context." },
  { slug: "agent-analytics", name: "Crawler Analytics", blurb: "Understand how AI bots and referrals reach your site.", body: "Connect your traffic signals to see which AI crawlers read your pages and which AI answers send visitors." },
  { slug: "sentiment", name: "Sentiment", blurb: "Measure the tone AI uses about you.", body: "Every recorded answer is scored for tone so you can see whether the narrative is improving." },
];

export const solutions = [
  { slug: "seo-teams", name: "SEO & Answer Teams", blurb: "Turn answer visibility into a weekly workflow." },
  { slug: "content-teams", name: "Content Teams", blurb: "Know what to write next and brief it in minutes." },
  { slug: "pr-teams", name: "PR & Comms", blurb: "Track the narrative AI repeats about your brand." },
  { slug: "agencies", name: "Agencies", blurb: "Manage many client brands from one workspace." },
  { slug: "retail", name: "Retail & Ecommerce", blurb: "Watch how AI recommends products in your category." },
  { slug: "travel", name: "Travel & Hospitality", blurb: "See which destinations and stays AI suggests." },
];

export const plans = [
  { id: "free", name: "Free", price: "$0", link: "/signup", prompts: 3, runs: 15, perks: ["3 tracked prompts", "15 runs per month", "Gemini answer engine", "Basic visibility score"] },
  { id: "starter", name: "Starter", price: "$47", link: process.env.NEXT_PUBLIC_PAY_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", prompts: 25, runs: 250, perks: ["25 tracked prompts", "250 runs per month", "Competitor tracking", "AI Marketer drafts"] },
  { id: "growth", name: "Growth", price: "$57", link: process.env.NEXT_PUBLIC_PAY_LINK_GROWTH || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", prompts: 75, runs: 750, perks: ["75 tracked prompts", "750 runs per month", "Sentiment scoring", "CSV export"], popular: true },
  { id: "pro", name: "Pro", price: "$97", link: process.env.NEXT_PUBLIC_PAY_LINK_PRO || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", prompts: 200, runs: 2000, perks: ["200 tracked prompts", "2,000 runs per month", "Unlimited context items", "Priority support"] },
];
export const planLimits: Record<string, { prompts: number; runs: number }> = Object.fromEntries(plans.map(p => [p.id, { prompts: p.prompts, runs: p.runs }]));

features.push(
  { slug: "benchmarking", name: "Benchmarking", blurb: "Compare your visibility with the rivals you track.", body: "See your visibility score next to the competitors you list in Settings, using the same prompts and the same runs, so the comparison is like for like." },
  { slug: "factcheck", name: "Fact Check", blurb: "Catch answers that get your brand wrong.", body: "Read the full text of each recorded answer next to your Context Manager entries so you can spot claims that contradict what you know to be true." },
  { slug: "shopping", name: "Product Visibility", blurb: "Watch how AI recommends products in your category.", body: "Track buying questions such as best-of and comparison prompts, then see which products and brands the engine names first." },
  { slug: "documents", name: "Drafts & Documents", blurb: "Every AI Marketer draft is saved and reviewable.", body: "Drafts are stored with the request that produced them, so your team can review, reuse and refine them. Nothing is published automatically." },
);

export const integrations = [
  { name: "Gemini", status: "Live", d: "Answer engine used to run your tracked prompts." },
  { name: "Supabase", status: "Live", d: "Authentication, database and row-level security." },
  { name: "Stripe", status: "Live", d: "Payment links with verified webhook activation." },
  { name: "CSV export", status: "Live", d: "Download every recorded run for your own reports." },
  { name: "Additional answer engines", status: "Planned", d: "More engines added to the same prompt workflow." },
  { name: "Analytics and CDN traffic sources", status: "Planned", d: "Connect crawler and referral data for Crawler Analytics." },
];

export const changelog = [
  ["Current", "Prompt tracking, Gemini runs, visibility score, competitor tracking, context manager, AI Marketer drafts, CSV export, Stripe-verified plans."],
];
