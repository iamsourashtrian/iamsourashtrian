"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { VocabularyEntry } from "@/data/sourashtra-vocabulary";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function SourashtraVocabularyExplorer({
  entries,
}: {
  entries: VocabularyEntry[];
}) {
  const [search, setSearch] = useState("");
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  const availableLetters = useMemo(
    () => new Set(entries.map((entry) => entry.word[0].toUpperCase())),
    [entries],
  );
  const visibleEntries = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...entries]
      .sort((left, right) => left.word.localeCompare(right.word))
      .filter((entry) => {
        const matchesLetter =
          !selectedLetter || entry.word.toUpperCase().startsWith(selectedLetter);
        const searchableText = [
          entry.word,
          entry.pronunciation,
          entry.meaning,
          entry.syllables.join(" "),
        ]
          .join(" ")
          .toLowerCase();

        return matchesLetter && (!query || searchableText.includes(query));
      });
  }, [entries, search, selectedLetter]);

  return (
    <div className="mx-auto max-w-content">
      <div className="flex items-center justify-between gap-4 border-b border-line pb-4 max-[600px]:items-stretch max-[600px]:flex-col">
        <label className="flex min-h-11 w-full max-w-[390px] items-center gap-3 border border-[#dedbd4] bg-paper px-3 text-moss focus-within:border-moss">
          <Search aria-hidden="true" size={17} />
          <input
            aria-label="Search Sourashtra vocabulary"
            className="min-w-0 flex-1 border-0 bg-transparent text-[15px] text-ink outline-none placeholder:text-[#8d887f]"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search words, syllables, or meanings"
            type="search"
            value={search}
          />
        </label>
        <span aria-live="polite" className="text-[12px] tracking-[.12em] text-muted">
          {String(visibleEntries.length).padStart(2, "0")}{" "}
          {visibleEntries.length === 1 ? "WORD" : "WORDS"}
        </span>
      </div>

      <nav
        aria-label="Filter vocabulary by first letter"
        className="mt-5 flex flex-wrap gap-1.5"
      >
        {alphabet.map((letter) => {
          const isAvailable = availableLetters.has(letter);
          const isSelected = selectedLetter === letter;

          return (
            <button
              aria-pressed={isSelected}
              className={`grid size-9 place-items-center border text-[13px] transition-colors ${
                isSelected
                  ? "border-moss bg-moss text-white"
                  : isAvailable
                    ? "border-line bg-paper text-ink hover:border-moss hover:text-moss"
                    : "cursor-not-allowed border-transparent bg-transparent text-[#c5c1b9]"
              }`}
              disabled={!isAvailable}
              key={letter}
              onClick={() =>
                setSelectedLetter((current) =>
                  current === letter ? null : letter,
                )
              }
              type="button"
            >
              {letter}
            </button>
          );
        })}
        {selectedLetter && (
          <button
            className="ml-2 px-2 text-[13px] text-moss underline underline-offset-4"
            onClick={() => setSelectedLetter(null)}
            type="button"
          >
            Show all
          </button>
        )}
      </nav>

      {visibleEntries.length > 0 ? (
        <div className="mt-7 grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">
          {visibleEntries.map((entry) => (
            <article
              className="group relative overflow-hidden border border-[#e1ded6] bg-paper p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#cfc9bd] hover:shadow-[0_9px_22px_rgba(32,29,25,.055)] max-[600px]:p-5"
              key={entry.word}
            >
              <span className="absolute top-0 right-0 h-1 w-16 bg-clay/70 transition-all group-hover:w-24" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] tracking-[.14em] text-muted">
                    SAMPLE ENTRY
                  </span>
                  <h2 className="mt-2 font-heading text-[32px] font-normal leading-tight tracking-[-.035em] text-ink">
                    {entry.word}
                  </h2>
                </div>
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f1efe9] font-heading text-[17px] text-moss"
                >
                  {entry.word[0].toUpperCase()}
                </span>
              </div>
              <div
                aria-label={`Syllables: ${entry.syllables.join(", ")}`}
                className="mt-5 flex flex-wrap items-center gap-2"
              >
                {entry.syllables.map((syllable, index) => (
                  <span className="flex items-center gap-2" key={`${syllable}-${index}`}>
                    {index > 0 && (
                      <span aria-hidden="true" className="text-clay">
                        ·
                      </span>
                    )}
                    <span className="border border-line bg-white px-2.5 py-1.5 font-heading text-[15px] text-ink">
                      {syllable}
                    </span>
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                Pronunciation: <span className="text-[#57534e]">{entry.pronunciation}</span>
              </p>
              <p className="mt-4 border-t border-line pt-4 text-[13px] leading-[1.75] text-[#625e57]">
                {entry.meaning}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center" role="status">
          <span className="text-[11px] tracking-[.14em] text-muted">
            NO MATCHING WORDS
          </span>
          <p className="mt-2 font-heading text-lg text-[#625e57]">
            Try another word or letter.
          </p>
        </div>
      )}
    </div>
  );
}
