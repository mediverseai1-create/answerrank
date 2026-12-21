import { notFound } from "next/navigation";
import { Page } from "@/components/Chrome";
const docs: Record<string, [string, string]> = {
  privacy: ["Privacy Policy", "We store the account details and workspace data you provide in order to run the service. We do not sell personal data. This is a template; have it reviewed before launch."],
  terms: ["Terms of Service", "By using AnswerRank you agree to use it lawfully. Paid plans are billed through Stripe. This is a template; have it reviewed before launch."],
};
export function generateStaticParams() { return Object.keys(docs).map(slug => ({ slug })); }
export default async function Legal({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const d = docs[slug]; if (!d) notFound();
  return (<Page><article className="mx-auto max-w-2xl px-4 py-24"><h1 className="text-4xl font-semibold">{d[0]}</h1><p className="mt-5 text-neutral-300">{d[1]}</p></article></Page>);
}
