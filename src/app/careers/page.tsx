import { Page } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
export default function P() { return (<Page><PageHero title="Careers" sub="We are a small team. There are no open roles listed right now." cta={false} />
<Cards cols={2} items={[{ t: "How we work", d: "Small teams, written decisions and shipping in short cycles." }, { t: "Interested anyway?", d: "Email careers@answerrank.example.com (replace with your real address in src/app/careers/page.tsx) with a note about what you would build." }]} /></Page>); }
