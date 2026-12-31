import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import CashCheck from "./CashCheck";

const title = "Gym Billing Software in Nepal | Nexfit by Nexis";
const description = "Track membership fees, dues and bank transfers with Nexfit. Try a daily cash calculator in Nepalese rupees and see how to reconcile gym payments at closing.";
const url = "/gym-billing-software";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
  twitter: { card: "summary_large_image", title, description },
};

export default function Billing() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">Nexfit by Nexis / Front desk</p>
      <h1 className="mt-5 max-w-4xl text-balance font-display text-4xl font-bold leading-tight sm:text-6xl">Gym billing software in Nepal</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">Nexfit connects membership fees and outstanding dues to each member’s record. On plans with accounting, staff can group payments by day, member or type and match bank transfers to renewals.</p>
      <div className="my-10 flex flex-wrap items-center gap-6 font-semibold">
        <a className="rounded-full bg-lime px-6 py-3 text-background" href={site.portal.register}>Try the free demo</a>
        <Link className="text-lime hover:underline" href="/gym-software-price-nepal">See software prices</Link>
      </div>
      <CashCheck />
      <section className="mt-14">
        <h2 className="font-display text-3xl font-bold">How to close a shift in Nexfit</h2>
        <ol className="mt-7 grid gap-7 md:grid-cols-3">
          {[
            ["Check member balances", "Open the member record and compare fees due with payments received. If a fee is Rs 3,000 and the member paid Rs 2,000, leave Rs 1,000 outstanding. Count only the payment in today’s receipts."],
            ["Match each transfer", "Compare the bank record with the member, date and amount. If two members paid the same fee, check the transfer references before assigning either payment."],
            ["Count the drawer", "Group transactions by day and payment type. Add cash payments to the opening float and subtract cash taken out. If the count differs, check for missed refunds or a bank payment recorded as cash."],
          ].map(([heading,body],i) => (
            <li key={heading} className="border-t border-line pt-5">
              <span className="text-sm text-lime">0{i+1}</span>
              <h3 className="my-3 text-xl font-semibold">{heading}</h3>
              <p className="leading-7 text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>
      <div className="mt-12 flex flex-wrap gap-6 font-semibold text-lime underline underline-offset-4">
        <Link href="/#packages">Compare accounting features</Link>
        <Link href="/blog/match-gym-bank-transfers">How to match bank transfers</Link>
        <Link href="/#contact">Ask Nexis about billing</Link>
      </div>
    </article>
  );
}
