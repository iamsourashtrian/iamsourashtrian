"use client";

import { Download, Search } from "lucide-react";
import { useMemo, useState } from "react";
import {
  bookCategories,
  type BookCategory,
  type LibraryBook,
} from "@/data/books";

function getDownloadUrl(book: LibraryBook) {
  return `https://archive.org/download/${encodeURIComponent(book.identifier)}/${encodeURIComponent(book.fileName)}`;
}

function getThumbnailUrl(book: LibraryBook) {
  return `https://archive.org/services/img/${encodeURIComponent(book.identifier)}`;
}

export default function BookLibrary({
  books,
}: {
  books: LibraryBook[];
}) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<BookCategory | null>(null);

  const visibleBooks = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return books.filter((book) => {
      const matchesCategory =
        !selectedCategory || book.category === selectedCategory;
      const searchableText =
        `${book.title} ${book.description} ${book.category}`.toLocaleLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [books, search, selectedCategory]);

  return (
    <div className="mx-auto max-w-[1120px]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#dedbd4] pb-5 max-[600px]:items-stretch max-[600px]:flex-col">
        <label className="flex min-h-12 w-full max-w-[460px] items-center gap-3 border border-[#dedbd4] bg-white px-4 text-moss transition-colors focus-within:border-moss">
          <Search aria-hidden="true" size={18} />
          <input
            aria-label="Search books"
            className="min-w-0 flex-1 border-0 bg-transparent text-[15px] text-ink outline-none placeholder:text-[#8d887f]"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by title, subject, or use"
            type="search"
            value={search}
          />
        </label>
        <span
          aria-live="polite"
          className="text-[11px] tracking-[.13em] text-muted"
        >
          SHOWING {String(visibleBooks.length).padStart(2, "0")} OF{" "}
          {String(books.length).padStart(2, "0")} BOOKS
        </span>
      </div>

      <div
        aria-label="Filter books by category"
        className="mt-5 flex flex-wrap gap-2"
        role="group"
      >
        <button
          aria-pressed={selectedCategory === null}
          className={`min-h-10 border px-4 text-[13px] transition-colors ${
            selectedCategory === null
              ? "border-moss bg-moss text-white"
              : "border-[#dedbd4] bg-white text-[#57534e] hover:border-moss hover:text-moss"
          }`}
          onClick={() => setSelectedCategory(null)}
          type="button"
        >
          All books
        </button>
        {bookCategories.map((category) => (
          <button
            aria-pressed={selectedCategory === category}
            className={`min-h-10 border px-4 text-[13px] transition-colors ${
              selectedCategory === category
                ? "border-moss bg-moss text-white"
                : "border-[#dedbd4] bg-white text-[#57534e] hover:border-moss hover:text-moss"
            }`}
            key={category}
            onClick={() =>
              setSelectedCategory((current) =>
                current === category ? null : category,
              )
            }
            type="button"
          >
            {category}
          </button>
        ))}
      </div>

      {visibleBooks.length > 0 ? (
        <div className="mt-8 grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
          {visibleBooks.map((book) => (
            <article
              className="group flex min-h-[310px] flex-col border border-[#e1ded6] bg-white transition duration-200 hover:-translate-y-1 hover:border-[#cfc9bd] hover:shadow-[0_14px_32px_rgba(32,29,25,.08)]"
              key={book.identifier}
            >
              <div
                aria-label={`Archive cover image for ${book.title}`}
                className="h-[170px] shrink-0 bg-[#e8e4da] bg-cover bg-center transition-transform duration-300 group-hover:bg-[length:105%] motion-reduce:transition-none"
                role="img"
                style={{
                  backgroundImage: `url("${getThumbnailUrl(book)}")`,
                }}
              />

              <div className="flex flex-1 flex-col p-5">
                <span className="text-[10px] tracking-[.12em] text-clay">
                  {book.category.toUpperCase()}
                </span>
                <h2 className="mt-2 font-heading text-[21px] font-medium leading-[1.3] tracking-[-.025em] text-ink">
                  {book.title}
                </h2>
                <p className="mt-3 flex-1 text-[14px] leading-[1.75] text-[#625e57]">
                  {book.description}
                </p>
                <a
                  className="mt-5 inline-flex min-h-11 items-center justify-between border-t border-line pt-3 text-[13px] font-medium text-moss transition-colors hover:text-clay"
                  href={getDownloadUrl(book)}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span>Download PDF</span>
                  <Download aria-hidden="true" size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center" role="status">
          <span className="text-[11px] tracking-[.14em] text-muted">
            NO MATCHING BOOKS
          </span>
          <p className="mt-2 font-heading text-lg text-[#625e57]">
            Try another search or choose a different category.
          </p>
          <button
            className="mt-4 text-[13px] text-moss underline underline-offset-4"
            onClick={() => {
              setSearch("");
              setSelectedCategory(null);
            }}
            type="button"
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
