import { Page, CTA } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
import { posts } from "@/lib/posts";
export default function P() { return (<Page><PageHero title="Research" sub="Analysis for leaders competing inside AI answers." cta={false} /><Cards items={posts.map(p => ({ t: p.title, d: p.body[0], href: `/resources/${p.slug}` }))} /><CTA /></Page>); }
