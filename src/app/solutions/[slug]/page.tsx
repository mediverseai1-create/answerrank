import Link from "next/link";
import { notFound } from "next/navigation";
import { Page, CTA } from "@/components/Chrome";
import { solutions, features } from "@/lib/site";

export function generateStaticParams() { return solutions.map(f => ({ slug: f.slug })); }

export default async function Solution({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = solutions.find(x => x.slug === slug);
  if (!s) notFound();
  return (
    <Page>
      <section className="hero-glow pt-24 pb-16 text-center px-4"><h1 className="text-5xl font-semibold tracking-tight">{s.name}</h1><p className="mx-auto mt-4 max-w-xl text-neutral-400">{s.blurb}</p><Link href="/signup" className="btn-white mt-8">Sign up free</Link></section>
      <section className="mx-auto max-w-6xl px-4 py-16"><h2 className="mb-6 text-2xl font-semibold">Tools for this team</h2>
        <div className="grid gap-4 md:grid-cols-3">{features.slice(0, 3).map(f => <Link key={f.slug} href={`/features/${f.slug}`} className="card p-5 hover:border-neutral-600"><div>{f.name}</div><p className="mt-1 text-sm text-neutral-500">{f.blurb}</p></Link>)}</div></section>
      <CTA />
    </Page>
  );
}
