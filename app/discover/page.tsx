import type { Metadata } from "next";
import ArticleExplorer from "@/components/article-explorer";
import { getArticles, toSummary } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Our principles",
  description:
    "Browse Sourashtra community principles through articles on history, language, family traditions, and community life.",
};

export default async function DiscoverPage() {
  const articles = (await getArticles())
    .filter((article) => article.listed)
    .map(toSummary);

  return (
    <section
      aria-labelledby="archive-title"
      className="border-t border-line bg-[#f6f5f1] px-[clamp(35px,8vw,120px)] pt-[83px] pb-[91px] max-[820px]:px-[7vw] max-[600px]:px-[22px] max-[600px]:pt-[58px] max-[600px]:pb-[61px]"
      id="archive"
    >
      <div className="mb-7 flex items-end justify-between max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-4">
        <div>
          <div className="mb-3 flex items-center gap-[9px] pt-[7px] max-[600px]:flex-wrap">
            <span className="font-heading text-[13px] text-clay">DISCOVER</span>
            <span className="h-px w-[19px] bg-[#c9c4ba]" />
            <span className="text-[11px] tracking-[.12em] text-muted">
              KNOWLEDGE FOR OUR COMMUNITY
            </span>
          </div>
          <h1 className="m-0 font-heading text-[clamp(34px,3.5vw,43px)] font-normal leading-[1.2] tracking-[-.04em]" id="archive-title">
            Our <em className="text-moss">Principles</em>
          </h1>
          <p className="mt-[10px] max-w-[560px] text-[15px] leading-[1.75] text-[#57534e]">
            Browse articles on Sourashtra history, language, family traditions,
            and community life.
          </p>
        </div>
        <span className="pb-[5px] text-[11px] tracking-[.12em] text-muted">
          {String(articles.length).padStart(2, "0")} PRINCIPLES TO EXPLORE
        </span>
      </div>
      <ArticleExplorer articles={articles} />
    </section>
  );
}
