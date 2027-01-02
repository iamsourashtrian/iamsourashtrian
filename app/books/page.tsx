import type { Metadata } from "next";
import BookLibrary from "@/components/book-library";
import { libraryBooks } from "@/data/books";

export const metadata: Metadata = {
  title: "Sourashtra book library",
  description:
    "Search and explore Sourashtra books for language learning, stories, history, dictionaries, and living traditions.",
};

export default function BooksPage() {
  return (
    <section
      aria-labelledby="books-title"
      className="border-t border-line bg-[#f6f5f1] px-[clamp(35px,8vw,120px)] pt-[72px] pb-[88px] max-[820px]:px-[7vw] max-[600px]:px-[22px] max-[600px]:pt-[53px] max-[600px]:pb-[60px]"
    >
      <header className="mx-auto mb-9 max-w-[1120px]">
        <div className="mb-4 flex items-center gap-[9px]">
          <span className="font-heading text-[13px] text-clay">
            LANGUAGE &amp; HERITAGE
          </span>
          <span className="h-px w-[19px] bg-[#c9c4ba]" />
          <span className="text-[11px] tracking-[.12em] text-muted">
            THE SOURASHTRA LIBRARY
          </span>
        </div>
        <div className="flex items-end justify-between gap-6 max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-3">
          <div>
            <h1
              className="m-0 font-heading text-[clamp(40px,5vw,58px)] font-normal leading-[1.12] tracking-[-.05em]"
              id="books-title"
            >
              Books that keep
              <br className="max-[600px]:hidden" /> our stories <em>alive.</em>
            </h1>
            <p className="mt-4 max-w-[630px] text-[16px] leading-[1.8] text-[#57534e]">
              This first shelf brings together selected scans from Internet
              Archive. Find a place to begin: learn the language, discover a
              story, trace our history, or explore traditions.
            </p>
          </div>
          <div className="grid shrink-0 justify-items-end max-[600px]:grid-flow-col max-[600px]:items-center max-[600px]:gap-3">
            <strong className="font-heading text-[43px] font-normal leading-none tracking-[-.04em] text-moss">
              {String(libraryBooks.length).padStart(2, "0")}
            </strong>
            <span className="mt-2 text-[10px] tracking-[.13em] text-muted max-[600px]:mt-0">
              SELECTED BOOKS
            </span>
          </div>
        </div>
      </header>

      <aside className="mx-auto mb-8 flex max-w-[1120px] items-center gap-5 border-y border-[#dcd8ce] bg-white/60 px-6 py-5 max-[600px]:items-start max-[600px]:gap-3 max-[600px]:px-4">
        <span aria-hidden="true" className="h-10 w-1 shrink-0 bg-clay/70" />
        <p className="m-0 text-[14px] leading-[1.75] text-[#625e57]">
          <span className="block text-[10px] tracking-[.13em] text-clay">
            WITH GRATITUDE
          </span>
          These books are managed by{" "}  
          <a
            className="font-semibold text-moss underline decoration-[#b8c5bb] underline-offset-4 hover:text-clay"
            href="https://subramanian-obula.blogspot.com/"
            rel="noreferrer"
            target="_blank"
          >
            Upamanyu Obulan.S.Subramanian
          </a> were digitized and shared by{" "}
          <a
            className="font-semibold text-moss underline decoration-[#b8c5bb] underline-offset-4 hover:text-clay"
            href="https://archive.org/details/@kondaa_senthilkumar"
            rel="noreferrer"
            target="_blank"
          >
            Konda Senthil Kumar
          </a>
          , helping preserve Sourashtra heritage and make it accessible to
          readers.
        </p>
      </aside>

      <BookLibrary books={libraryBooks} />

      <p className="mx-auto mt-8 max-w-[1120px] border-l-2 border-clay/60 pl-4 text-[13px] leading-[1.75] text-[#716d65]">
        Books open directly from Internet Archive. Availability, file size, and
        reuse rights vary by item; check the Archive record for details.
      </p>
    </section>
  );
}
