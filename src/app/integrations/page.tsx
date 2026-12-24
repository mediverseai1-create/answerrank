import { Page, CTA } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
import { integrations } from "@/lib/site";
export default function P() { return (<Page><PageHero title="Integrations" sub="The infrastructure behind AnswerRank." cta={false} /><Cards cols={2} items={integrations.map(i => ({ t: i.name, d: i.d }))} /><CTA /></Page>); }
