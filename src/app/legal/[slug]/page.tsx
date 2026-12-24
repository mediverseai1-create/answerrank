import { notFound } from "next/navigation";
import { Page } from "@/components/Chrome";
const docs: Record<string, [string, string[]]> = {
  privacy: ["Privacy Policy", ["AnswerRank stores your account email and the business data you enter, including brand details, prompts, context and drafts, in order to run the service.", "Prompts, context and related business data are sent to Google's Gemini service to produce answers, analysis and drafts. Payments are processed by Stripe; AnswerRank does not store card details. Data is hosted with Supabase.", "We do not sell your data."]],
  terms: ["Terms of Service", ["You may use AnswerRank only for lawful business purposes and are responsible for activity under your account.", "AI output can be inaccurate. Review every draft and finding before you rely on it or publish it.", "Paid plans are billed through Stripe at the price shown at checkout. Usage limits apply to each plan."]],
};
export function generateStaticParams() { return Object.keys(docs).map(slug => ({ slug })); }
export default async function Legal({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const d = docs[slug]; if (!d) notFound();
  return (<Page><article className="mx-auto max-w-2xl px-4 py-24"><h1 className="text-4xl font-semibold">{d[0]}</h1>{d[1].map(t => <p key={t} className="mt-5 text-neutral-300">{t}</p>)}</article></Page>);
}
