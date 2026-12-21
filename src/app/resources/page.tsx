import Link from "next/link";
import { Page, CTA } from "@/components/Chrome";
import { posts } from "@/lib/posts";
export default function Resources() {
  return (<Page>
    <section className="hero-glow pt-24 pb-10 text-center"><h1 className="text-5xl font-semibold tracking-tight">Resources</h1><p className="mt-4 text-neutral-400">Practical notes on winning visibility in AI answers.</p></section>
    <section className="mx-auto max-w-3xl space-y-4 px-4 pb-20">{posts.map(p => <Link key={p.slug} href={`/resources/${p.slug}`} className="card block p-6 hover:border-neutral-600"><h3 className="text-lg">{p.title}</h3><p className="mt-1 text-sm text-neutral-500">{p.body[0]}</p></Link>)}</section>
    <CTA /></Page>);
}
