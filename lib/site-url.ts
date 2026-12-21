export function getSiteUrl() {
  // The live site redirects nexisfitness.com to www, so use www for canonicals and the sitemap.
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.nexisfitness.com";
  return value.replace(/\/$/, "");
}
