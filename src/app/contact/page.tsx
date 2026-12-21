import Link from "next/link";
import { Page } from "@/components/Chrome";
export default function Contact() {
  return (<Page><section className="mx-auto max-w-xl px-4 py-28 text-center"><h1 className="text-4xl font-semibold">Contact</h1><p className="mt-4 text-neutral-400">Questions about plans or your account? Email <a className="underline" href="mailto:support@answerrank.example.com">support@answerrank.example.com</a> (replace with your real address in <code>src/app/contact/page.tsx</code>).</p><Link href="/signup" className="btn-white mt-8">Sign up</Link></section></Page>);
}
