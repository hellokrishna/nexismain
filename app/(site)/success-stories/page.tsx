import { FeedbackForm } from "./FeedbackForm";
import type { Metadata } from "next";
import { ResourcePage } from "@/components/ResourcePage";
import { getClients, getReviews } from "@/lib/cms";
const title = "Nexfit Client Gyms in Nepal | Nexis";
const description = "Explore the Nexfit client directory and see how gyms can share their experience with membership management, billing and attendance.";
const url = "/success-stories";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
  twitter: { card: "summary_large_image", title, description },
};

export default async function Page() {
  const [clients, reviews] = await Promise.all([getClients(), getReviews()]);
  return (
    <><ResourcePage
      label="Client gyms"
      heading="Gyms using Nexfit in Nepal"
      intro="Meet gyms listed by Nexis and read their feedback as it becomes available."
      sections={[]}
      question="Share your gym’s experience"
      answer="Tell us what changed at your front desk. Include a date range, how you measured the change and what you are comfortable publishing. Please leave out individual member details."
      href="#feedback"
      action="Give feedback"
    >
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clients.map(gym => <li key={gym.id} className="rounded-2xl border border-line bg-card p-6">
          <h2 className="text-xl font-semibold">{gym.name}</h2>
          <p className="mt-2 text-lime">{gym.district}</p>
        </li>)}
      </ul>
      {reviews.filter(review => review.quote.trim()).map(review => (
        <figure key={review.id} className="mt-8 border-l-2 border-lime pl-5">
          <blockquote className="text-xl">{review.quote}</blockquote>
          <figcaption className="mt-3 text-muted">{[review.name,review.role,review.gym].filter(Boolean).join(" · ")}</figcaption>
        </figure>
      ))}
    </ResourcePage><FeedbackForm /></>
  );
}
