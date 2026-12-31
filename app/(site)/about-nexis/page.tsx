import type { Metadata } from "next";
import { ResourcePage } from "@/components/ResourcePage";
import { site } from "@/content/site";
const title = "About Nexis | Makers of Nexfit Gym Software in Nepal";
const description = "Meet Nexis, the software company behind Nexfit in Nepal. Learn about gym management, device setup, staff training and how to arrange a demo.";
const url = "/about-nexis";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {

  return (
    <ResourcePage
      label="About Nexis"
      heading="Nexis, the team behind Nexfit"
      intro="Nexis builds Nexfit, cloud-based gym management software for gyms and fitness clubs in Nepal. Our work connects the membership sold at the front desk with the visit recorded at the door."
      sections={[
  [
    "For reception teams",
    "Look up memberships, review renewal applications and check attendance. Staff can see when a plan expires and which members need a follow-up."
  ],
  [
    "For gym owners",
    "Compare traffic and membership activity. Plans with accounting add cash, bank and transaction reports so you can review the day’s collections alongside visits."
  ],
  [
    "For a new location",
    "Tell us your active member count, the door equipment you already have and the tasks staff handle each day. We can discuss device setup, software configuration and desk training."
  ]
]}
      question="Arrange a Nexfit demo"
      answer="Bring a sample renewal and a typical closing report without member details. Ask the team to walk through both using your preferred package."
      href="/#contact"
      action="Contact Nexis"
    >
      <p className="mt-8">Email <a className="text-lime underline" href={"mailto:" + site.email}>{site.email}</a></p>
    </ResourcePage>
  );
}
