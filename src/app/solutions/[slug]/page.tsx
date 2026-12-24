import { notFound } from "next/navigation";
import { Page, CTA } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
import { solutions, features } from "@/lib/site";

export function generateStaticParams() { return solutions.map(f => ({ slug: f.slug })); }

export default async function Solution({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = solutions.find(x => x.slug === slug);
  if (!s) notFound();
  return (
    <Page>
      <PageHero title={s.name} sub={s.blurb} />
      <div className="pt-12"><Cards items={features.map(f => ({ t: f.name, d: f.blurb, href: `/features/${f.slug}` }))} /></div>
      <CTA />
    </Page>
  );
}
