import Link from "next/link";
import { features, solutions } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-white font-semibold text-lg">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 20 12 3l9 17h-5l-4-8-4 8H3Z" fill="#fff" /></svg>
      AnswerRank
    </Link>
  );
}

function Drop({ label, items, base }: { label: string; items: { slug: string; name: string; blurb: string }[]; base: string }) {
  return (
    <div className="group relative">
      <button className="text-sm text-neutral-400 hover:text-white py-4">{label} ▾</button>
      <div className="invisible group-hover:visible absolute left-0 top-full w-72 card p-2 z-50">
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

export function Header() {
  return (
    <>
      <header className="sticky top-0 z-40 bg-black/90 backdrop-blur border-b border-line">
        <div className="mx-auto max-w-6xl h-[52px] px-4 flex items-center justify-between">
          <Logo />
          <nav className="hidden md:flex items-center gap-7">
            <Drop label="Platform" items={features} base="/features" />
            <Link href="/resources" className="text-sm text-neutral-400 hover:text-white">Resources</Link>
            <Drop label="Solutions" items={solutions} base="/solutions" />
            <Link href="/customers" className="text-sm text-neutral-400 hover:text-white">Customers</Link>
            <Link href="/pricing" className="text-sm text-neutral-400 hover:text-white">Pricing</Link>
            <Link href="/about" className="text-sm text-neutral-400 hover:text-white">About</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className="btn-ghost">Sign in</Link>
            <Link href="/signup" className="btn-white">Sign up</Link>
          </div>
        </div>
      </header>
      <div className="border-b border-line bg-black">
        <Link href="/resources" className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 py-3 text-sm text-white">
          <span className="rounded-md bg-accent px-2 py-0.5 text-accent-ink">New</span>
          Prompt tracking is live. Create a free workspace and see your first visibility score →
        </Link>
      </div>
    </>
  );
}

export function Footer() {
  const col = (t: string, links: [string, string][]) => (
    <div>
      <div className="mb-3 text-sm text-white">{t}</div>
      <ul className="space-y-2">{links.map(([n, h]) => <li key={n}><Link href={h} className="text-sm text-neutral-500 hover:text-white">{n}</Link></li>)}</ul>
    </div>
  );
  return (
    <footer className="border-t border-line bg-black">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-6">
        <div><Logo /><p className="mt-3 text-sm text-neutral-500">Track and improve how AI answers talk about your brand.</p></div>
        {col("Platform", features.slice(0, 5).map(f => [f.name, `/features/${f.slug}`]))}
        {col("Solutions", solutions.slice(0, 5).map(f => [f.name, `/solutions/${f.slug}`]))}
        {col("Resources", [["Blog", "/resources"], ["Research", "/research"], ["Events", "/events"], ["Community", "/community"], ["Changelog", "/changelog"]])}
        {col("Company", [["About", "/about"], ["Customers", "/customers"], ["Pricing", "/pricing"], ["Enterprise", "/enterprise"], ["Integrations", "/integrations"], ["Partners", "/partners"], ["Careers", "/careers"], ["Newsroom", "/newsroom"], ["Contact", "/contact"], ["Privacy", "/legal/privacy"], ["Terms", "/legal/terms"]])}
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
    <section className="hero-glow border-t border-line py-24 text-center">
      <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight">Be the answer when customers ask AI.</h2>
      <p className="mx-auto mt-4 max-w-xl text-neutral-400">Create a free workspace, add your brand and see where you stand in minutes.</p>
      <div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn-white">Sign up free</Link><Link href="/login" className="btn-ghost border border-line rounded-lg">Sign in</Link></div>
    </section>
  );
}
