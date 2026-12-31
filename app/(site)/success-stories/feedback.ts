"use server";

import { addDeskMessage } from "@/lib/desk";

export async function sendFeedback(_: string, form: FormData) {
  const field = (key: string) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  if (field("website")) return "invalid";
  const name = field("name");
  const studio = field("studio");
  const email = field("email");
  const message = field("feedback");
  if (!name || !studio || name.length > 80 || studio.length > 80 ||
      email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      message.length < 10 || message.length > 1500) return "invalid";
  try {
    await addDeskMessage({
      name, studio, email, phone: "",
      packageInterest: field("permission") === "yes" ? "Feedback · publication allowed" : "Feedback · private only",
      message,
    });
    return "saved";
  } catch {
    return "unavailable";
  }
}
