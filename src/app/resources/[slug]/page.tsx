import { notFound } from "next/navigation";
import { Page, CTA } from "@/components/Chrome";
import { posts } from "@/lib/posts";
export function generateStaticParams() { return posts.map(p => ({ slug: p.slug })); }
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = posts.find(x => x.slug === slug); if (!p) notFound();
  return (<Page><article className="mx-auto max-w-2xl px-4 py-24"><h1 className="text-4xl font-semibold tracking-tight">{p.title}</h1>{p.body.map((t, i) => <p key={i} className="mt-5 text-neutral-300">{t}</p>)}</article><CTA /></Page>);
}
