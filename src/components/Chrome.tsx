import Link from "next/link";
import { features, solutions } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-white font-semibold text-lg">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 20 12 3l9 17h-5l-4-8-4 8H3Z" fill="#fff" /></svg>
      AnswerRank
    </Link>
  );
}

function Drop({ label, items, base }: { label: string; items: { slug: string; name: string; blurb: string }[]; base: string }) {
  return (
    <div className="group relative">
      <button type="button" className="text-sm text-neutral-400 hover:text-white py-4">{label}</button>
      <div className="invisible group-hover:visible group-focus-within:visible absolute left-0 top-full w-72 card p-2 z-50">
        {items.map(i => (
          <Link key={i.slug} href={`${base}/${i.slug}`} className="block rounded-lg p-3 hover:bg-white/5">
            <div className="text-sm text-white">{i.name}</div>
            <div className="text-xs text-neutral-500">{i.blurb}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

const main: [string, string][] = [["Research", "/research"], ["Use Cases", "/use-cases"], ["Pricing", "/pricing"], ["About", "/about"]];

export function Header() {
  return (
    <>
      <header className="sticky top-0 z-40 bg-black border-b border-line">
        <div className="mx-auto max-w-6xl h-[56px] px-4 flex items-center justify-between gap-2">
          <Logo />
          <nav className="hidden lg:flex items-center gap-7">
            <Drop label="Platform" items={features} base="/features" />
            <Drop label="Solutions" items={solutions} base="/solutions" />
            {main.map(([n, h]) => <Link key={h} href={h} className="text-sm text-neutral-400 hover:text-white">{n}</Link>)}
          </nav>
          <div className="flex items-center gap-1">
            <Link href="/login" className="btn-ghost hidden sm:inline-block">Sign in</Link>
            <Link href="/signup" className="btn-white">Sign up</Link>
            <details className="lg:hidden">
              <summary className="ml-1 cursor-pointer list-none p-2" aria-label="Menu"><span className="block h-0.5 w-5 bg-white" /><span className="mt-1 block h-0.5 w-5 bg-white" /><span className="mt-1 block h-0.5 w-5 bg-white" /></summary>
              <div className="absolute inset-x-0 top-full max-h-[75vh] overflow-y-auto border-b border-line bg-black p-4">
                {[...main, ["Sign in", "/login"] as [string, string]].map(([n, h]) => <Link key={h} href={h} className="block py-2 text-sm">{n}</Link>)}
                <div className="mt-3 text-xs text-neutral-500">Platform</div>
                {features.map(f => <Link key={f.slug} href={`/features/${f.slug}`} className="block py-2 text-sm">{f.name}</Link>)}
                <div className="mt-3 text-xs text-neutral-500">Solutions</div>
                {solutions.map(f => <Link key={f.slug} href={`/solutions/${f.slug}`} className="block py-2 text-sm">{f.name}</Link>)}
              </div>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  const col = (t: string, links: [string, string][]) => (
    <div>
      <div className="mb-3 text-sm text-white">{t}</div>
      <ul className="space-y-2">{links.map(([n, h]) => <li key={h}><Link href={h} className="text-sm text-neutral-500 hover:text-white">{n}</Link></li>)}</ul>
    </div>
  );
  return (
    <footer className="border-t border-line bg-black">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-14 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1"><Logo /><p className="mt-3 text-sm text-neutral-500">The AI platform that measures and improves how AI engines recommend your business.</p></div>
        {col("Platform", features.map(f => [f.name, `/features/${f.slug}`]))}
        {col("Company", [["About", "/about"], ["Use Cases", "/use-cases"], ["Research", "/research"], ["Security", "/enterprise"], ["Integrations", "/integrations"]])}
        {col("Account", [["Pricing", "/pricing"], ["Sign up", "/signup"], ["Sign in", "/login"], ["Privacy", "/legal/privacy"], ["Terms", "/legal/terms"]])}
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-neutral-600">© {new Date().getFullYear()} AnswerRank. All rights reserved.</div>
    </footer>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return <><Header />{children}<Footer /></>;
}

export function CTA() {
  return (
    <section className="hero-glow border-t border-line px-4 py-24 text-center">
      <h2 className="mx-auto max-w-2xl text-3xl md:text-4xl font-semibold tracking-tight">Own the answer your buyers trust.</h2>
      <p className="mx-auto mt-4 max-w-xl text-neutral-400">Put AI to work measuring your market position and drafting the content that improves it.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/signup" className="btn-white">Create account</Link><Link href="/login" className="btn-ghost border border-line rounded-lg">Sign in</Link></div>
    </section>
  );
}
