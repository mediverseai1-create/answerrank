import Link from "next/link";
import { Page } from "@/components/Chrome";
export default function NotFound() {
  return <Page><section className="px-4 py-32 text-center"><h1 className="text-3xl font-semibold">Page not found</h1><p className="mt-3 text-neutral-400"><Link href="/" className="underline">Return to the AnswerRank home page</Link></p></section></Page>;
}
