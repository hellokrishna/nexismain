import type { Metadata } from "next";
import { ResourcePage } from "@/components/ResourcePage";

const title = "Gym Software Comparison in Nepal | Nexfit";
const description = "Compare how a spreadsheet, standalone entry reader and Nexfit handle fees, door access and renewals. Use a practical demo checklist for gyms in Nepal.";
const url = "/gym-software-comparison";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {

  return (
    <ResourcePage
      label="Compare options"
      heading="Compare gym software, spreadsheets and entry devices"
      intro="Consider a member who pays by bank transfer five minutes before class. Ask who confirms the transfer, who updates the plan and what happens when the member reaches the door."
      sections={[
  [
    "Spreadsheet",
    "A shared sheet can work for a small team with a staffed entrance. Someone checks the transfer, updates the expiry date and tells the entrance staff. Decide who handles edits when two shifts overlap."
  ],
  [
    "Standalone entry reader",
    "A reader can manage entry with a local list. Check whether your model imports renewals or requires someone to update the list. Include staff time for keeping payment and access records aligned."
  ],
  [
    "Nexfit with a linked door",
    "Nexfit uses membership status for entry. On plans with accounting, staff can also match bank payments to members. Ask for a live demonstration of the renewal and check-in using the device you intend to buy."
  ]
]}
      question="Compare the same year of costs"
      answer="Add hardware, installation, twelve months of software, messaging and support to each quote. Then record how many staff minutes the test renewal takes. A lower device price may mean more work at the desk."
      href="/gym-billing-software"
      action="Test a billing workflow"
    >
    </ResourcePage>
  );
}
