"use client";

import { useMemo, useState } from "react";
import { Database, Download, ExternalLink, Library, Search } from "lucide-react";
import {
  researchCategories,
  type ResearchItem,
} from "@/data/research";

const categories = ["All research", ...researchCategories] as const;

export default function ResearchExplorer({
  items,
}: {
  items: ResearchItem[];
}) {
  const [category, setCategory] =
    useState<(typeof categories)[number]>("All research");
  const [search, setSearch] = useState("");

  const visibleItems = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return items.filter((item) => {
      const matchesCategory =
        category === "All research" || item.category === category;
      const searchableText = [
        ...item.titles,
        item.author,
        item.year,
        item.category,
        item.focus,
        item.overview,
        ...item.resources.map((resource) => resource.label),
      ]
        .join(" ")
        .toLocaleLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [category, items, search]);

  return (
    <div>
      <div className="mb-7 border-y border-line py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            aria-label="Filter research by category"
            className="flex flex-wrap gap-2"
            role="group"
          >
            {categories.map((item) => (
              <button
                aria-pressed={category === item}
                className={`min-h-11 cursor-pointer border px-4 text-[13px] transition-colors duration-200 hover:border-moss/40 hover:text-moss ${category === item ? "border-moss bg-moss text-white hover:bg-moss hover:text-white" : "border-line bg-paper text-[#625e57]"}`}
                key={item}
                onClick={() => setCategory(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          <label className="flex min-h-11 min-w-[min(100%,270px)] flex-1 items-center gap-3 border border-line bg-white px-3 text-[#817c74] sm:max-w-[310px]">
            <Search aria-hidden="true" size={17} />
            <input
              aria-label="Search Sourashtra research"
              className="min-w-0 flex-1 border-0 bg-transparent text-[14px] text-ink outline-none placeholder:text-[#817c74]"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search titles, authors, topics…"
              type="search"
              value={search}
            />
          </label>
        </div>
      </div>

      <p aria-live="polite" className="mb-4 text-[12px] text-muted">
        Showing {visibleItems.length} of {items.length} references
      </p>

      {visibleItems.length > 0 ? (
        <div className="grid grid-cols-2 items-start gap-5 max-[720px]:grid-cols-1">
          {visibleItems.map((item, index) => (
            <article
              className={`h-full border border-line bg-paper p-6 transition-colors duration-200 hover:border-[#cfc9bc] max-[600px]:p-5 ${index === 0 ? "border-t-2 border-t-clay" : ""}`}
              key={item.id}
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="border border-[#d8e0d9] bg-[#edf1ed] px-2.5 py-1 text-[11px] font-medium tracking-[.04em] text-moss">
                  {item.category}
                </span>
                <span className="font-heading text-[13px] tracking-[.04em] text-muted">
                  {item.year}
                </span>
              </div>
              <h2 className="m-0 font-heading text-[20px] font-medium leading-[1.4] tracking-[-.025em] text-ink max-[600px]:text-[18px]">
                {item.titles.map((title, titleIndex) => (
                  <span key={title}>
                    {titleIndex > 0 && (
                      <span className="text-muted"> · </span>
                    )}
                    <em className="not-italic">{title}</em>
                  </span>
                ))}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.6] text-moss">
                {item.author}
              </p>
              <div className="mt-5 border-t border-line pt-4">
                <p className="m-0 text-[11px] font-medium uppercase tracking-[.1em] text-muted">
                  Focus
                </p>
                <p className="mt-1 text-[14px] leading-[1.65] text-[#57534e]">
                  {item.focus}
                </p>
                <p className="mt-3 text-[14px] leading-[1.75] text-[#625e57]">
                  {item.overview}
                </p>
              </div>
              <div className="mt-5 border-t border-line pt-4">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[.1em] text-muted">
                  Read or find this source
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.resources.map((resource) => {
                    const Icon =
                      resource.type === "pdf"
                        ? Download
                        : resource.type === "catalog"
                          ? Library
                          : resource.type === "dataset"
                            ? Database
                            : ExternalLink;

                    return (
                      <a
                        className="inline-flex min-h-11 items-center gap-2 border border-line bg-white px-3 text-[12px] font-medium text-moss transition-colors duration-200 hover:border-moss hover:bg-[#edf1ed]"
                        href={resource.href}
                        key={resource.href}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <Icon aria-hidden="true" size={15} />
                        {resource.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div
          className="border border-dashed border-line px-6 py-10 text-center"
          role="status"
        >
          <p className="font-heading text-[20px] text-ink">
            No research found
          </p>
          <p className="mt-2 text-[14px] text-[#625e57]">
            Try a different title, author, topic, or category.
          </p>
        </div>
      )}
    </div>
  );
}
