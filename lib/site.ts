export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://iamsourashtrian.org"
).replace(/\/$/, "");

export const siteName = "Sourashtra";
export const siteDescription =
  "A living archive for the histories, language, family traditions, and stories of the Sourashtra community.";

export const staticRoutes = [
  "/",
  "/discover",
  "/gotras",
  "/choultries",
  "/sabhas",
  "/books",
  "/hall-of-fame",
  "/member-achievements",
  "/non-technical-contributing",
  "/technical-contributing",
  "/privacy-policy",
  "/terms-and-conditions",
  "/acceptable-use-policy",
  "/data-retention-policy",
];
