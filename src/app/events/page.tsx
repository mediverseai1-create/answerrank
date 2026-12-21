import { Page, CTA } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
export default function P() { return (<Page><PageHero title="Events and webinars" sub="No dates are scheduled yet. These are the formats we plan to run." />
<Cards items={[{ t: "Live walkthroughs", d: "Set up a workspace and run your first prompts together." }, { t: "Workshops", d: "Choose prompts, read answers and plan the content that follows." }, { t: "Office hours", d: "Bring a real brand and get feedback on your tracking set." }]} /><CTA /></Page>); }
