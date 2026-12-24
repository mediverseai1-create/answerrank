import { notFound } from "next/navigation";
import { Page, CTA } from "@/components/Chrome";
import { PageHero } from "@/components/Hero";
import { features } from "@/lib/site";

export function generateStaticParams() { return features.map(f => ({ slug: f.slug })); }

export default async function Feature({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = features.find(x => x.slug === slug);
  if (!f) notFound();
  return (
    <Page>
      <PageHero title={f.name} sub={f.blurb} />
      <section className="mx-auto max-w-3xl px-4 py-16"><p className="text-lg text-neutral-300">{f.body}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">{f.points.map(t => <div key={t} className="card p-5 text-sm">{t}</div>)}</div></section>
      <CTA />
    </Page>
  );
}
