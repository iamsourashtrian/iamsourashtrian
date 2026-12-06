"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import ArticleCard from "@/components/article-card";
import type { ArticleSummary } from "@/lib/articles";

export default function ArticleExplorer({
  articles,
}: {
  articles: ArticleSummary[];
}) {
  const [category, setCategory] = useState("Everything");
  const [search, setSearch] = useState("");
  const categories = [
    "Everything",
    ...Array.from(new Set(articles.map((article) => article.category))),
  ];
  const visibleArticles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        category === "Everything" || article.category === category;
      const matchesSearch =
        !query ||
        `${article.title} ${article.description} ${article.category}`
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [articles, category, search]);

  return (
    <div>
      <div className="mb-[25px] flex min-h-[47px] items-center justify-between gap-[15px] border-b border-line pb-3 max-[600px]:items-stretch max-[600px]:flex-col">
        <div
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-[7px]"
          role="group"
        >
          {categories.map((item) => (
            <button
              aria-pressed={category === item}
              className={`min-h-[32px] cursor-pointer border px-[11px] text-[13px] transition-colors hover:border-[#dedbd4] hover:bg-paper hover:text-ink ${category === item ? "border-[#dedbd4] bg-paper text-ink" : "border-transparent bg-transparent text-[#77736b]"}`}
              key={item}
              onClick={() => setCategory(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-[7px] text-[#817c74]">
          <Search aria-hidden="true" size={16} />
          <input
            aria-label="Search articles"
            className="w-[160px] border-0 bg-transparent text-[14px] text-ink outline-none placeholder:text-[#8d887f]"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search principles"
            type="search"
            value={search}
          />
        </label>
      </div>

      {visibleArticles.length > 0 ? (
        <div className="grid grid-cols-2 items-start gap-x-[19px] gap-y-6 max-[600px]:grid-cols-1">
          {visibleArticles.map((article, index) => (
            <ArticleCard
              key={article.slug}
              article={article}
              featured={index === 0}
            />
          ))}
        </div>
      ) : (
        <div className="min-h-[120px] py-6 text-[#77736b]" role="status">
          <span className="text-[11px] tracking-[.12em] text-muted">NO PRINCIPLES FOUND</span>
          <p className="font-heading text-[17px]">Try another search or choose a different category.</p>
        </div>
      )}
    </div>
  );
}
