import Link from "next/link";
export function PageHero({ title, sub, cta = true }: { title: string; sub?: string; cta?: boolean }) {
  return (
    <section className="hero-glow px-4 pb-14 pt-20 text-center">
      <h1 className="mx-auto max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight">{title}</h1>
      {sub && <p className="mx-auto mt-4 max-w-xl text-neutral-400">{sub}</p>}
      {cta && <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/signup" className="btn-white">Create account</Link><Link href="/login" className="btn-ghost border border-line rounded-lg">Sign in</Link></div>}
    </section>
  );
}
export function Cards({ items, cols = 3 }: { items: { t: string; d: string; href?: string }[]; cols?: 2 | 3 }) {
  return (
    <div className={`mx-auto grid max-w-6xl gap-4 px-4 pb-20 ${cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
      {items.map(i => {
        const inner = <><h3 className="text-lg">{i.t}</h3><p className="mt-2 text-sm text-neutral-400">{i.d}</p></>;
        return i.href ? <Link key={i.t} href={i.href} className="card p-6 hover:border-neutral-600">{inner}</Link> : <div key={i.t} className="card p-6">{inner}</div>;
      })}
    </div>
  );
}
