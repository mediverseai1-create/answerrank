export const features = [
  { slug: "answer-insights", name: "Answer Insights", blurb: "AI analyzes how AI engines answer your buyers' prompts.", body: "AnswerRank sends each tracked prompt to Gemini, then analyzes the answer: whether your brand is named, where it ranks against competitors, which sources appear and what tone is used.", points: ["Mention and ranking position on every run", "Competitors named in the same answer", "Full answer text for audit"] },
  { slug: "marketer", name: "AI Marketer", blurb: "AI decides where you are losing and drafts the response.", body: "The AI Marketer reads your brand context and the prompts where competitors were named and you were not, then drafts the content to close the gap. Your team approves before anything ships.", points: ["Grounded in your brand context", "Targets recorded visibility gaps", "Human approval on every draft"] },
  { slug: "context-manager", name: "Context Manager", blurb: "The source of truth that directs every AI draft.", body: "Record positioning, audiences, competitors and offerings once. The AI Marketer uses that context on every draft, so output stays on message across your team.", points: ["Six structured context categories", "Applied to every draft", "Editable by your team at any time"] },
  { slug: "benchmarking", name: "Benchmarking", blurb: "Measure your share of AI answers against competitors.", body: "AnswerRank checks every answer for the competitors you name, using the same prompts and runs, so leadership sees exactly who is winning the recommendation.", points: ["Competitor mention counts", "Average ranking position", "Visibility trend over time"] },
  { slug: "sentiment", name: "Sentiment", blurb: "AI classifies the tone of every answer that names you.", body: "Each answer that mentions your brand is classified as positive, neutral or negative, giving communications teams early warning of narrative risk.", points: ["Positive, neutral or negative on each mention", "Full answer text behind every label", "Included in CSV export"] },
  { slug: "factcheck", name: "Fact Check", blurb: "Expose claims about your business that are wrong.", body: "Review the full text of each recorded answer against your brand context and act on inaccurate claims before they reach your pipeline.", points: ["Every answer stored in full", "Context Manager as your reference", "Draft corrections with the AI Marketer"] },
];

export const solutions = [
  { slug: "seo-teams", name: "Search Teams", blurb: "Run AI answer visibility as a measured, repeatable program." },
  { slug: "content-teams", name: "Content Teams", blurb: "Direct production to the prompts where your business is losing." },
  { slug: "pr-teams", name: "Communications Teams", blurb: "Monitor the narrative AI engines repeat about your company." },
  { slug: "agencies", name: "Agencies", blurb: "Give clients hard evidence of their position in AI answers." },
  { slug: "retail", name: "Retail and Ecommerce", blurb: "Track which products AI engines recommend in your category." },
  { slug: "travel", name: "Travel and Hospitality", blurb: "See which properties and destinations AI engines put first." },
];

export const plans = [
  { id: "free", name: "Free", price: "$0", link: "", prompts: 3, runs: 15, perks: ["3 tracked prompts", "15 runs per month", "Visibility score and competitor tracking", "CSV export"] },
  { id: "starter", name: "Starter", price: "$47", link: process.env.NEXT_PUBLIC_PAY_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", prompts: 25, runs: 250, perks: ["25 tracked prompts", "250 runs per month", "AI Marketer drafts", "CSV export"] },
  { id: "growth", name: "Growth", price: "$57", link: process.env.NEXT_PUBLIC_PAY_LINK_GROWTH || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", prompts: 75, runs: 750, perks: ["75 tracked prompts", "750 runs per month", "AI Marketer drafts", "CSV export"], popular: true },
  { id: "pro", name: "Pro", price: "$97", link: process.env.NEXT_PUBLIC_PAY_LINK_PRO || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", prompts: 200, runs: 2000, perks: ["200 tracked prompts", "2,000 runs per month", "AI Marketer drafts", "CSV export"] },
];
export const planLimits: Record<string, { prompts: number; runs: number }> = Object.fromEntries(plans.map(p => [p.id, { prompts: p.prompts, runs: p.runs }]));

export const integrations = [
  { name: "Gemini", d: "The AI engine that answers, analyzes and drafts." },
  { name: "Supabase", d: "Authentication, database and row-level security." },
  { name: "Stripe", d: "Secure checkout for every paid plan." },
  { name: "CSV export", d: "Every recorded run, ready for your reporting stack." },
];
