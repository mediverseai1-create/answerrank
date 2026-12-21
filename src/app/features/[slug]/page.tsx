import Link from "next/link";
import { notFound } from "next/navigation";
import { Page, CTA } from "@/components/Chrome";
import { features } from "@/lib/site";

export function generateStaticParams() { return features.map(f => ({ slug: f.slug })); }

export default async function Feature({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = features.find(x => x.slug === slug);
  if (!f) notFound();
  return (
    <Page>
      <section className="hero-glow pt-24 pb-16 text-center px-4">
        <h1 className="text-5xl font-semibold tracking-tight">{f.name}</h1>
        <p className="mx-auto mt-4 max-w-xl text-neutral-400">{f.blurb}</p>
        <Link href="/signup" className="btn-white mt-8">Sign up free</Link>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-16"><p className="text-lg text-neutral-300">{f.body}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">{["Set up in minutes", "Grounded in your data", "You approve every change"].map(t => <div key={t} className="card p-5 text-sm">{t}</div>)}</div></section>
      <CTA />
    </Page>
  );
}
