import { Page } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
export default function P() { return (<Page><PageHero title="Newsroom" sub="Press and product announcements." cta={false} /><Cards cols={2} items={[{ t: "Latest", d: "Product updates are listed in the changelog.", href: "/changelog" }, { t: "Press enquiries", d: "Email press@answerrank.example.com (replace in src/app/newsroom/page.tsx)." }]} /></Page>); }
