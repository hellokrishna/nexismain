"use client";

import { useState } from "react";

const labels = ["Opening cash", "Cash payments", "Bank transfers", "Cash paid out", "Cash counted at closing"];
const example = ["1000", "2000", "3000", "500", "2500"];
const money = (paisa: number) => "Rs " + (paisa / 100).toLocaleString("en-US", { maximumFractionDigits: 2 });

export default function CashCheck() {
  const [values, setValues] = useState(example);
  const amounts = values.map(value => /^\d{1,10}(?:\.\d{1,2})?$/.test(value.trim()) ? Math.round(Number(value) * 100) : NaN);
  const [opening,cash,bank,out,count] = amounts;
  const expected = opening + cash - out;
  const difference = count - expected;

  return (
    <section className="rounded-3xl border border-line bg-card p-5 sm:p-9">
      <h2 className="font-display text-2xl font-bold sm:text-3xl">Daily cash calculator</h2>
      <p className="mt-3 max-w-2xl leading-7 text-muted">Try the example or enter your shift totals in NPR. Bank transfers count toward receipts but stay out of the drawer. These figures stay in your browser and do not update your gym records.</p>
      <div className="mt-7 grid gap-7 lg:grid-cols-[3fr_2fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {labels.map((label,i) => (
            <label key={label} className="text-sm font-medium">{label}
              <input inputMode="decimal" autoComplete="off" value={values[i]} aria-invalid={!Number.isFinite(amounts[i])}
                onChange={event => setValues(values.map((v,j) => i === j ? event.target.value : v))}
                className="mt-2 block w-full min-w-0 rounded-xl border border-line bg-background px-4 py-3 text-base tabular-nums focus:outline-lime aria-invalid:border-alert" />
            </label>
          ))}
          <button type="button" className="self-end justify-self-start py-3 font-semibold text-lime hover:underline" onClick={() => setValues(example)}>Reset example</button>
        </div>
        <div aria-live="polite" aria-atomic="true" className="rounded-2xl bg-lime p-6 text-background">
          {amounts.every(Number.isFinite) ? (
            <>
              <p className="text-sm font-medium">Expected closing cash</p>
              <p className="mt-2 break-words text-3xl font-bold tabular-nums">{money(expected)}</p>
              <p className="mt-4">Cash and bank receipts · {money(cash + bank)}</p>
              <p className="mt-5 border-t border-black/20 pt-5 text-lg font-semibold">
                {expected < 0 ? "Check payouts and opening cash. Expected cash is negative." : difference === 0 ? "Cash matches the count" : money(Math.abs(difference)) + (difference < 0 ? " short" : " over")}
              </p>
            </>
          ) : <p>Enter a nonnegative amount in every field. Use up to 10 digits and two decimal places, without commas.</p>}
        </div>
      </div>
    </section>
  );
}
