import { Page } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
export default function P() { return (<Page><PageHero title="Partners" sub="For agencies and consultants who manage AI visibility for clients." cta={false} />
<Cards cols={2} items={[{ t: "Agency use", d: "Run one account per client and share CSV exports with them." }, { t: "Talk to us", d: "Email partners@answerrank.example.com (replace in src/app/partners/page.tsx) to discuss working together." }]} /></Page>); }
