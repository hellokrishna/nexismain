"use client";

import { useActionState, useState } from "react";
import { sendFeedback } from "./feedback";
import { site } from "@/content/site";

const input = "mt-2 w-full rounded-xl border border-line bg-background p-3";
export function FeedbackForm() {
  const [status, action, pending] = useActionState(sendFeedback, "");
  const [values, setValues] = useState({ name: "", studio: "", email: "", feedback: "", permission: false });
  return (
    <section id="feedback" className="mx-auto mb-16 max-w-6xl scroll-mt-24 px-5">
      <div className="rounded-3xl border border-line bg-card p-6 sm:p-9">
        <h2 className="font-display text-2xl font-bold">Tell us about Nexfit at your gym</h2>
        {status === "saved" ? <p role="status" className="mt-5 text-lime">Thank you. Your feedback reached the Nexis team. {values.permission ? "We’ll review it before publishing." : "It will stay private."}</p> :
          <form action={action} className="mt-6 grid gap-5 sm:grid-cols-2">
            <input hidden name="website" autoComplete="off" tabIndex={-1} />
            {(["name","studio","email"] as const).map((key,i) => (
              <label key={key} className={i === 2 ? "sm:col-span-2" : ""}>
                {["Your name","Gym name","Email for follow-up (private)"][i]}
                <input name={key} type={i === 2 ? "email" : "text"} required maxLength={i === 2 ? 120 : 80}
                  className={input} value={values[key]} disabled={pending}
                  onChange={e => setValues({...values,[key]:e.target.value})} />
              </label>
            ))}
            <label className="sm:col-span-2">What worked well? What could we improve?
              <textarea name="feedback" required minLength={10} maxLength={1500} rows={5} disabled={pending}
                value={values.feedback} onChange={e => setValues({...values,feedback:e.target.value})}
                className={input} placeholder="Describe a recent shift without sharing member details." />
            </label>
            <label className="flex items-start gap-3 sm:col-span-2">
              <input type="checkbox" name="permission" value="yes" checked={values.permission} disabled={pending}
                onChange={e => setValues({...values,permission:e.target.checked})} className="mt-1 size-5 shrink-0 accent-lime" />
              Optional. Nexis may publish my feedback with my name and gym on this website. Leave unchecked to keep it private.
            </label>
            <button disabled={pending} className="w-fit cursor-pointer rounded-full bg-lime px-6 py-3 font-semibold text-background">{pending ? "Sending…" : "Send feedback"}</button>
            {status && <p role="alert" className="text-alert">{status === "invalid" ? "Check your details and include at least 10 characters of feedback." : "We couldn’t save your feedback. Please email " + site.email + "."}</p>}
          </form>}
      </div>
    </section>
  );
}
