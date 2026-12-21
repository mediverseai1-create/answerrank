import { Page } from "@/components/Chrome";
import { PageHero } from "@/components/Hero";
import { changelog } from "@/lib/site";
export default function P() { return (<Page><PageHero title="Changelog" sub="What has shipped in AnswerRank." cta={false} /><div className="mx-auto max-w-2xl space-y-4 px-4 pb-24">{changelog.map(([v, d]) => <div key={v} className="card p-5"><div className="text-sm text-accent-ink">{v}</div><p className="mt-1 text-neutral-300">{d}</p></div>)}</div></Page>); }
