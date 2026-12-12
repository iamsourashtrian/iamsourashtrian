import { gotras } from "@/data/gotras";
import { getArticles } from "@/lib/articles";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const articles = await getArticles();

  const body = `# ${siteName}

> ${siteDescription}

## Directories

- [Gotras](${siteUrl}/gotras): Searchable Sourashtra gotra directory (${gotras.length} entries)
- [Choultries](${siteUrl}/choultries): Community choultry directory
- [Sabhas](${siteUrl}/sabhas): Community sabha directory
- [Books](${siteUrl}/books): Books and reference material
- [Member achievements](${siteUrl}/member-achievements): Community member achievements
- [Hall of fame](${siteUrl}/hall-of-fame): Sourashtra community members and their achievements

## Stories

${articles
  .filter((a) => a.listed)
  .map((a) => `- [${a.title}](${siteUrl}/stories/${a.slug}): ${a.description}`)
  .join("\n")}

## Contribute

- [Share knowledge](${siteUrl}/non-technical-contributing): Non-technical ways to contribute
- [Technical guide](${siteUrl}/technical-contributing): Developer contribution guide
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
