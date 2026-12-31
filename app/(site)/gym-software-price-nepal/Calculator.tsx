"use client";

import { useState } from "react";
import type { Package } from "@/content/types";

function amount(value: string) {
  const match = /^(?:Rs\.?|NPR)?\s*(\d+|\d{1,3}(?:,\d{3})+)(?:\.00)?$/i.exec(value.trim());
  return match ? Number(match[1].replaceAll(",", "")) : NaN;
}

const money = (n: number) => "Rs " + n.toLocaleString("en-US");

export default function Calculator({ plans }: { plans: Package[] }) {
  const [annual, setAnnual] = useState(true);
  return (
    <section className="mt-10" aria-label="First-year cost calculator">
      <div className="inline-flex rounded-full border border-line p-1" role="group" aria-label="Billing schedule">
        {[true, false].map(year => (
          <button key={String(year)} type="button" aria-pressed={annual === year}
            className="cursor-pointer rounded-full px-5 py-3 text-sm font-semibold aria-pressed:bg-lime aria-pressed:text-background"
            onClick={() => setAnnual(year)}>
            {year ? "Pay yearly" : "Pay monthly"}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-6 grid gap-5 md:grid-cols-2">
        {plans.map(plan => {
          const device = amount(plan.device);
          const monthly = amount(plan.monthly);
          const yearly = amount(plan.yearly);
          const software = annual ? yearly : monthly * 12;
          const saving = monthly * 12 - yearly;
          return (
            <section key={plan.id} className="rounded-3xl border border-line bg-card p-6 sm:p-8">
              <h2 className="text-xl font-semibold">{plan.audience}</h2>
              <p className="mt-2 text-muted">{plan.monthly} per month or {plan.yearly} per year</p>
              {Number.isFinite(device + monthly + yearly) ? (
                <>
                  <p className="mt-7 text-sm text-muted">First year · {annual ? "annual payment" : "monthly payments"}</p>
                  <p className="mt-1 text-4xl font-bold tabular-nums text-lime">{money(device + software)}</p>
                  <dl className="my-6">
                    {[
                      ["One-time device", device],
                      [annual ? "Annual subscription" : "12 monthly payments", software],
                      ["Device + first payment", device + (annual ? yearly : monthly)],
                      ["Next 12 months at renewal", software],
                    ].map(([label,value]) => (
                      <div key={label} className="flex justify-between gap-3 border-t border-line py-3">
                        <dt className="text-muted">{label}</dt>
                        <dd className="shrink-0 font-medium tabular-nums">{money(Number(value))}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-sm leading-6">First year with {annual ? "monthly payments" : "annual payment"}: {money(device + (annual ? monthly * 12 : yearly))}. {saving > 0 && <>Paying yearly saves {money(saving)}.</>}</p>
                </>
              ) : <p className="mt-5">Contact Nexis for a device and subscription quote.</p>}
            </section>
          );
        })}
      </div>
    </section>
  );
}
