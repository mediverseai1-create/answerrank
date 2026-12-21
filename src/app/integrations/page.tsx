import { Page, CTA } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
import { integrations } from "@/lib/site";
export default function P() { return (<Page><PageHero title="Integrations" sub="What AnswerRank connects to today, and what is on the way." /><Cards items={integrations.map(i => ({ t: i.name, d: i.d, tag: i.status }))} /><CTA /></Page>); }
