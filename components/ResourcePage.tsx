import Link from "next/link";
import type { ReactNode } from "react";

export function ResourcePage({ label, heading, intro, sections, question, answer, href, action, children }: {
  label: string; heading: string; intro: string; sections: string[][]; question: string; answer: string; href: string; action: string; children?: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">Nexfit by Nexis / {label}</p>
      <h1 className="mt-5 max-w-4xl text-balance font-display text-4xl font-bold leading-tight sm:text-6xl">{heading}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">{intro}</p>
      {sections.length > 0 && <div className="mt-12 grid gap-5 md:grid-cols-3">
        {sections.map(([title,body],i) => (
          <section key={title} className="rounded-3xl border border-line bg-card p-6">
            <span className="text-sm font-semibold text-lime">0{i+1}</span>
            <h2 className="mb-3 mt-5 text-xl font-semibold">{title}</h2>
            <p className="leading-7 text-muted">{body}</p>
          </section>
        ))}
      </div>}
      {children}
      <section className="mt-12 border-t border-line pt-9">
        <h2 className="font-display text-2xl font-bold">{question}</h2>
        <p className="mt-4 max-w-3xl leading-7 text-muted">{answer}</p>
        <div className="mt-8 flex flex-wrap items-center gap-6 font-semibold">
          <Link className="rounded-full bg-lime px-6 py-3 text-background" href={href}>{action}</Link>
          <Link className="text-lime hover:underline" href="/gym-management-software-nepal">Buyer’s guide</Link>
        </div>
      </section>
    </article>
  );
}
