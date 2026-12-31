import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

const title = "Gym Owner Portal | Attendance, Billing and Renewals";
const description = "Use Nexfit by Nexis to review gym attendance, reconcile cash and bank payments, and follow up with members in Nepal. Sign in or explore the demo.";

export const metadata = {
  title, description,
  alternates: { canonical: "/gym-owners" },
  openGraph: { title, description, url: "/gym-owners" },
  twitter: { card: "summary_large_image", title, description },
};

const guides = [
  {
    id: "attendance", label: "Attendance", heading: "Who stopped coming in?",
    image: "followups.png", alt: "Nexfit member follow-up dashboard",
    intro: "A member can have a valid plan and still miss a week of training. Use attendance records to spot a change before the membership expires.",
    steps: [
      "Review the follow-up list for active members and check the number of days since each last visit.",
      "Check for a membership freeze or a recent call before contacting someone.",
      "Record the reason for the absence so the next shift knows whether to follow up.",
    ],
  },
  {
    id: "billing", label: "Billing", heading: "Do today’s payments add up?",
    image: "analytics-dark.png", alt: "Revenue, cash and bank totals on the Nexfit analytics dashboard",
    intro: "At closing time, compare the cash in the drawer with cash transactions. Bank payments count toward revenue but should stay out of the drawer total.",
    steps: [
      "Filter transactions by day and separate cash from bank payments.",
      "Compare membership payments, renewals and locker fees with the corresponding records.",
      "If a member paid NPR 3,000 by bank transfer, check for that amount in bank transactions before recording it again.",
    ],
  },
  {
    id: "renewals", label: "Renewals", heading: "Which plans expire next?",
    image: "messaging-send.png", alt: "Nexfit message scheduling, contact selection and SMS balance",
    intro: "Give members time to renew before their next visit. Nexfit lets members apply for renewal from home and staff review applications at the desk.",
    steps: [
      "Review upcoming expiries separately from memberships that have already ended.",
      "Check pending renewal applications and remove anyone who has already renewed from your reminder list.",
      "Preview the message and check the recipient list and SMS balance before scheduling reminders.",
    ],
  },
];

export default function OwnerPortal() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lime">Nexfit by Nexis / Nepal</p>
      <h1 className="mt-4 font-display text-5xl font-bold tracking-tight sm:text-7xl">Gym owner portal</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">Sign in to manage your gym, or explore how a front desk team uses Nexfit throughout the day.</p>
      <div className="my-8 flex flex-wrap gap-3 font-semibold">
        <a className="rounded-full bg-lime px-6 py-3 text-background" href={site.portal.login}>Sign in to Nexfit</a>
        <a className="rounded-full border border-line px-6 py-3 hover:border-lime" href={site.portal.register}>Try the free demo</a>
      </div>
      <nav aria-label="Gym owner guides" className="grid gap-3 sm:grid-cols-3">
        {guides.map((guide,i) => (
          <a key={guide.id} href={"#" + guide.id} className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 hover:border-lime">
            <span className="text-sm text-lime">0{i+1}</span>{guide.label}<span className="ml-auto">↓</span>
          </a>
        ))}
      </nav>
      {guides.map((guide) => (
        <section key={guide.id} id={guide.id} className="grid scroll-mt-16 items-center gap-8 border-b border-line py-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-lime">{guide.label}</p>
            <h2 className="my-4 font-display text-3xl font-bold">{guide.heading}</h2>
            <p className="leading-7 text-muted">{guide.intro}</p>
            <ol className="mt-5 list-decimal space-y-3 pl-5 leading-7 marker:text-lime">
              {guide.steps.map(step => <li key={step}>{step}</li>)}
            </ol>
          </div>
          <a href={"/dashboards/" + guide.image} className="block rounded-xl border border-line bg-card p-3 hover:border-lime">
            <Image src={"/dashboards/" + guide.image} alt={guide.alt} width={1024} height={510} className="h-auto w-full rounded-lg" />
            <span className="mt-3 block text-sm text-muted">View full {guide.label.toLowerCase()} screenshot ↗</span>
          </a>
        </section>
      ))}
      <div className="mt-10 flex flex-wrap gap-6 text-lime underline underline-offset-4">
        <Link href="/gym-billing-software">Check daily cash totals</Link>
        <Link href="/#packages">Compare Nexfit plans</Link>
        <Link href="/#contact">Talk to Nexis</Link>
        <Link href="/blog">Read gym management guides</Link>
      </div>
    </div>
  );
}
