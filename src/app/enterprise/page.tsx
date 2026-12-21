import { Page, CTA } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
export default function P() { return (<Page><PageHero title="Security and control for your whole team" sub="How AnswerRank keeps your workspace data separate and your brand in charge of what gets published." />
<Cards items={[
 { t: "Isolated workspaces", d: "Row-level security means every query is limited to the signed-in account's own rows." },
 { t: "Approval first", d: "The AI Marketer only produces drafts. Nothing is sent to your site or channels." },
 { t: "Server-side keys", d: "AI and payment secrets stay on the server and are never sent to the browser." },
 { t: "Verified billing", d: "Paid access starts only after a signed Stripe webhook confirms payment." },
 { t: "Exportable data", d: "Download all recorded runs as CSV whenever you need them." },
 { t: "Transparent numbers", d: "Scores are ratios of stored runs, so you can check every figure." }]} />
<CTA /></Page>); }
