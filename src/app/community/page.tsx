import { Page, CTA } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
export default function P() { return (<Page><PageHero title="Community" sub="Share what works with other marketers." />
<Cards items={[{ t: "Guides", d: "Read practical notes in Resources.", href: "/resources" }, { t: "Feedback", d: "Tell us what to build next through the contact page.", href: "/contact" }, { t: "Changelog", d: "Follow what ships.", href: "/changelog" }]} /><CTA /></Page>); }
