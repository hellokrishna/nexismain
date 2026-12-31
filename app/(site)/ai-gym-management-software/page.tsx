import type { Metadata } from "next";
import { ResourcePage } from "@/components/ResourcePage";

const title = "AI Gym Management Software in Nepal | Nexfit";
const description = "Explore optional NexisFit AI advice in English and Nepali. Learn how to check gym attendance trends and measure a follow-up campaign.";
const url = "/ai-gym-management-software";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {

  return (
    <ResourcePage
      label="AI and analytics"
      heading="AI for gym management in Nepal"
      intro="Nexfit tracks visits and payments. The separate NexisFit analytics portal can use AI to suggest what a gym owner should investigate next. Ask Nexis about availability and setup for your plan."
      sections={[
  [
    "Start with a question",
    "Suppose fewer members checked in this week. Compare the same weekdays and check that all devices reported visits. A missing day of scans can look like a sudden drop in attendance."
  ],
  [
    "Review the suggestion",
    "With OpenAI configured, the portal uses summary figures to suggest two actions and a measure of success. Owners can request advice in Nepali or English. Local recommendations remain available without an AI connection."
  ],
  [
    "Test one change",
    "For example, invite a group of absent members who agreed to receive messages to reconnect with a trainer. Record how many return within seven days. Review the results before expanding the campaign."
  ]
]}
      question="How to measure a return visit"
      answer="If 8 of 40 members return within a week, the return rate is 20%. Compare it with a similar group over the same dates. This is an example calculation, not a measured Nexfit customer result."
      href="/gym-owners"
      action="Explore the owner portal"
    >
    </ResourcePage>
  );
}
