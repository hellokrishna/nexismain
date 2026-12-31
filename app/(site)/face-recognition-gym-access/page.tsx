import type { Metadata } from "next";
import { ResourcePage } from "@/components/ResourcePage";

const title = "Face Recognition Gym Access in Nepal | Nexfit";
const description = "See how Nexfit connects door access with membership status. Test renewals, expired plans and attendance before choosing an entry device.";
const url = "/face-recognition-gym-access";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {

  return (
    <ResourcePage
      label="Face recognition"
      heading="Face recognition for gym entry in Nepal"
      intro="A face match identifies a member. The membership record tells the front desk whether that person has access today. Test both steps during a demo, especially if your gym handles renewals at the entrance."
      sections={[
  [
    "Before installation",
    "Count active members who need entry, including the next intake. Ask Nexis which reader works with your door and what installation includes. The device capacity and the number of records in the software are separate."
  ],
  [
    "At the entrance",
    "For a test member with an active plan, check that the door opens and the visit appears in attendance. Try an expired test plan, renew it at the desk and measure how long the change takes to reach the door."
  ],
  [
    "When a scan fails",
    "Have staff check the member record before asking for another scan. Agree on a staffed alternative for people who cannot use the reader. Ask the installer to demonstrate how entry works during a connection outage."
  ]
]}
      question="Questions to ask before enrollment"
      answer="Where does the device store face data? Who can remove a record when a member leaves? Ask for a demonstration of deletion and discuss an alternative check-in method before collecting data."
      href="/gym-software-price-nepal"
      action="Compare device prices"
    >
    </ResourcePage>
  );
}
