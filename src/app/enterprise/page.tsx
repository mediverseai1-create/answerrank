import { Page, CTA } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
export default function P() { return (<Page><PageHero title="Security and control" sub="Your data stays isolated, and your team decides what gets published." cta={false} />
<Cards items={[
 { t: "Isolated accounts", d: "Row-level security limits every query to the signed-in account's own records." },
 { t: "Approval first", d: "The AI Marketer produces drafts. Nothing is published automatically." },
 { t: "Server-side secrets", d: "AI and payment keys stay on the server and never reach the browser." },
 { t: "Verified billing", d: "Paid access starts only after Stripe confirms payment with a signed notification." },
 { t: "Portable data", d: "Export every recorded run as CSV." },
 { t: "Auditable numbers", d: "Scores are direct ratios of stored runs, so every figure can be checked." }]} /><CTA /></Page>); }
