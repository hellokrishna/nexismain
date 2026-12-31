import type { Metadata } from "next";
import Link from "next/link";
import { getPackages } from "@/lib/cms";
import { site } from "@/content/site";

const path = "/gym-management-software-nepal";
const title = "Gym Management Software in Nepal | Nexfit Buyer’s Guide";
const description = "Compare Nexfit device capacity, monthly fees and annual plans in Nepal. Use three front desk tests to check membership, attendance and payment workflows.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
  twitter: { card: "summary_large_image", title, description },
};

const tests = [
  ["Renew an expired membership", "Use a test member whose plan ended yesterday. Check the door status, process a renewal and check again. Ask the team to show when access returns and where staff can see the new expiry date."],
  ["Find a missed visit", "Choose an active member who usually trains three times a week but has missed seven days. Find their last check-in, check for a freeze and log a follow-up so the next shift can see it."],
  ["Reconcile a mixed payment day", "On a plan with accounting, enter Rs 2,000 in cash and Rs 3,000 by bank transfer for two test renewals. The day’s receipts should rise by Rs 5,000 while cash rises by only Rs 2,000."],
];

export default async function Guide() {
  const plans = await getPackages();
  return (
    <article className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">Nexfit by Nexis / Buyer’s guide</p>
      <h1 className="mt-5 max-w-4xl text-balance font-display text-4xl font-bold leading-tight sm:text-6xl">How to choose gym management software in Nepal</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">Start with two numbers. How many people need door access today, and how many will need it next year? Nexfit separates the capacity of the entry device from the number of member records you can keep in the software.</p>
      <h2 className="mb-5 mt-14 font-display text-2xl font-bold">Which device fits your gym?</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {plans.map(plan => (
          <section key={plan.id} className="rounded-3xl border border-line bg-card p-6">
            <h3 className="text-xl font-semibold text-lime">{plan.audience}</h3>
            <dl className="my-5">
              {[["Device, one time", plan.device], ["Software per month", plan.monthly], ["Software per year", plan.yearly]].map(([label,price]) => (
                <div key={label} className="flex justify-between gap-3 border-t border-line py-3">
                  <dt className="text-muted">{label}</dt><dd className="font-semibold tabular-nums">{price}</dd>
                </div>
              ))}
            </dl>
            <p className="leading-7">{plan.description}</p>
          </section>
        ))}
      </div>
      <p className="mt-6 max-w-3xl leading-7 text-muted">For example, a gym with 420 active members and 900 historical records fits a 500-member device today. If you expect 120 more active members by next season, plan for 540. Ask about device upgrades before buying.</p>
      <p className="mt-4 max-w-3xl leading-7 text-muted">For your first-year budget, add the device price to either 12 monthly payments or one annual payment. Ask whether installation, taxes and SMS credits cost extra.</p>
      <h2 className="mt-14 font-display text-3xl font-bold">Three tests to run during a demo</h2>
      <ol className="my-8 grid gap-6 lg:grid-cols-3">
        {tests.map(([heading,body],i) => (
          <li key={heading} className="border-t border-line pt-5">
            <span className="text-sm text-lime">0{i+1}</span>
            <h3 className="my-3 text-xl font-semibold">{heading}</h3>
            <p className="leading-7 text-muted">{body}</p>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-6 pt-5 font-semibold">
        <a href={site.portal.register} className="rounded-full bg-lime px-6 py-3 text-background">Try the free demo</a>
        <Link href="/gym-software-price-nepal" className="text-lime hover:underline">Calculate first-year costs</Link>
        <Link href="/#packages" className="text-lime hover:underline">Full feature lists</Link>
        <Link href="/gym-owners" className="text-lime hover:underline">Gym owner portal</Link>
      </div>
    </article>
  );
}
