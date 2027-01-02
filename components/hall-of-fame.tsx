"use client";

import Image from "next/image";
import { useState } from "react";
import { Search, UserRound } from "lucide-react";
import {
  hallOfFameEras,
  type HallOfFameEntry,
} from "@/data/hall-of-fame";

function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function HallOfFame({
  entries,
}: {
  entries: HallOfFameEntry[];
}) {
  const [query, setQuery] = useState("");
  const [failedImages, setFailedImages] = useState<Set<string>>(
    () => new Set(),
  );
  const normalizedQuery = normalizeSearchText(query.trim());
  const filteredEntries = entries.filter((entry) =>
    normalizeSearchText(
      `${entry.name} ${entry.period} ${entry.contribution} ${
        hallOfFameEras.find((era) => era.id === entry.era)?.title ?? ""
      }`,
    ).includes(normalizedQuery),
  );

  return (
    <>
      <div className="mx-auto mt-10 flex max-w-[650px] items-center gap-3 border border-line bg-white px-4 py-3 focus-within:border-moss">
        <Search aria-hidden="true" className="shrink-0 text-moss" size={19} />
        <label className="sr-only" htmlFor="hall-of-fame-search">
          Search people and achievements
        </label>
        <input
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
          id="hall-of-fame-search"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a name or contribution"
          type="search"
          value={query}
        />
        {query && (
          <button
            className="shrink-0 text-[13px] text-moss underline underline-offset-4 hover:text-clay"
            onClick={() => setQuery("")}
            type="button"
          >
            Clear
          </button>
        )}
      </div>

      <p
        aria-live="polite"
        className="mx-auto mt-4 max-w-[1100px] px-6 text-[13px] text-muted max-[600px]:px-[22px]"
      >
        {filteredEntries.length}{" "}
        {filteredEntries.length === 1 ? "profile" : "profiles"}
        {normalizedQuery ? " found" : " remembered"}
      </p>

      {filteredEntries.length > 0 ? (
        <div className="mx-auto mt-5 max-w-[1100px] px-6 max-[600px]:mx-[22px] max-[600px]:px-0">
          {hallOfFameEras.map((era) => {
            const eraEntries = filteredEntries.filter(
              (entry) => entry.era === era.id,
            );

            if (eraEntries.length === 0) return null;

            return (
              <section
                aria-labelledby={`era-${era.id}`}
                className="mb-12 last:mb-0"
                key={era.id}
              >
                <h2
                  className="mb-5 border-b border-line pb-3 font-heading text-[25px] font-normal tracking-[-.03em] max-[600px]:text-[22px]"
                  id={`era-${era.id}`}
                >
                  {era.title}
                </h2>
                <ul className="grid list-none grid-cols-3 gap-4 p-0 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-3">
                  {eraEntries.map((entry) => (
                    <li className="min-w-0" key={entry.id}>
                      <article className="h-full overflow-hidden border border-line bg-white transition-colors hover:border-moss">
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#e8eee9]">
                          {entry.image && !failedImages.has(entry.id) ? (
                            <Image
                              alt={entry.imageAlt ?? entry.name}
                              className="object-cover"
                              fill
                              onError={() =>
                                setFailedImages((failed) =>
                                  new Set(failed).add(entry.id),
                                )
                              }
                              sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 350px"
                              src={entry.image}
                            />
                          ) : (
                            <div
                              aria-label={`Image unavailable for ${entry.name}`}
                              className="flex h-full flex-col items-center justify-center gap-2 text-moss"
                              role="img"
                            >
                              <UserRound aria-hidden="true" size={38} strokeWidth={1.2} />
                              <span className="text-[11px] tracking-[.08em] text-muted">
                                PHOTO UNAVAILABLE
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="px-5 py-5">
                          <p className="text-[12px] leading-[1.5] text-clay">
                            {entry.period}
                          </p>
                          <h3 className="mt-2 font-heading text-[19px] font-medium leading-[1.35] tracking-[-.025em]">
                            {entry.name}
                          </h3>
                          <p className="mt-3 line-clamp-3 text-[14px] leading-[1.75] text-[#625e57]">
                            {entry.contribution}
                          </p>
                          {entry.image && entry.imageSourceUrl && (
                            <p className="mt-3 text-[11px] leading-[1.6] text-muted">
                              <a
                                className="underline underline-offset-2 hover:text-moss"
                                href={entry.imageSourceUrl}
                                rel="noopener noreferrer"
                                target="_blank"
                              >
                                Image source
                              </a>
                              {entry.imageCredit && ` · ${entry.imageCredit}`}
                            </p>
                          )}
                        </div>
                      </article>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <div
          aria-live="polite"
          className="mx-auto mt-5 max-w-[1100px] border border-line bg-[#f6f5f1] px-6 py-10 text-center max-[600px]:mx-[22px]"
        >
          <h2 className="font-heading text-[21px] font-normal">No profiles found</h2>
          <p className="mt-2 text-[14px] leading-[1.7] text-muted">
            Try another name, era or contribution.
          </p>
        </div>
      )}
    </>
  );
}
