export function getSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://software.nexisfitness.com";
  // Older production settings pointed the software site at the member network.
  if (/^https?:\/\/(www\.)?nexisfitness\.com\/?$/i.test(value)) {
    return "https://software.nexisfitness.com";
  }
  return value.replace(/\/$/, "");
}
