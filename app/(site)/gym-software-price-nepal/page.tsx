import type { Metadata } from "next";
import Link from "next/link";
import { getPackages } from "@/lib/cms";
import Calculator from "./Calculator";

const title = "Gym Software Price in Nepal | Nexfit Cost Calculator";
const description = "Compare Nexfit gym software prices in Nepal. Calculate your first year with one entry device, compare monthly and annual payments, and see renewal costs in NPR.";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/gym-software-price-nepal" },
  openGraph: { title, description, url: "/gym-software-price-nepal" },
  twitter: { card: "summary_large_image", title, description },
};

export default async function Prices() {
  const plans = await getPackages();
  return (
    <article className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">Nexfit by Nexis / Pricing in NPR</p>
      <h1 className="mt-5 max-w-4xl text-balance font-display text-4xl font-bold leading-tight sm:text-6xl">Gym software prices in Nepal</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">Your first year with Nexfit includes one entry device and 12 months of software. Compare the full cost with what you pay on day one.</p>
      <Calculator plans={plans} />
      <section className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold">What changes when I renew?</h2>
          <p className="mt-3 leading-7 text-muted">If you keep the same device, budget for software only. The renewal estimate assumes today’s prices and the same billing schedule. Device capacity refers to active members using the door.</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold">What else should I budget for?</h2>
          <p className="mt-3 leading-7 text-muted">Before ordering, ask Nexis to confirm whether the quote includes installation, taxes, door hardware and SMS credits. This estimate only uses the listed device and subscription prices.</p>
        </div>
      </section>
      <div className="mt-10 flex flex-wrap items-center gap-6 font-semibold">
        <Link className="rounded-full bg-lime px-6 py-3 text-background" href="/#contact">Request a quote</Link>
        <Link className="text-lime hover:underline" href="/gym-management-software-nepal">Choose a device</Link>
        <Link className="text-lime hover:underline" href="/gym-billing-software">Explore gym billing</Link>
        <Link className="text-lime hover:underline" href="/#packages">Compare features</Link>
      </div>
    </article>
  );
}
