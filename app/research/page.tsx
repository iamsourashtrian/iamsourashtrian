import type { Metadata } from "next";
import ResearchExplorer from "@/components/research-explorer";
import { researchItems } from "@/data/research";

export const metadata: Metadata = {
  title: "Sourashtra research",
  description:
    "Explore research on Sourashtra language, history, and culture, from early community histories to contemporary language datasets.",
};

export default function ResearchPage() {
  return (
    <section
      aria-labelledby="research-title"
      className="border-t border-line bg-[#f6f5f1] px-[clamp(35px,8vw,120px)] pt-[72px] pb-[86px] max-[820px]:px-[7vw] max-[600px]:px-[22px] max-[600px]:pt-[53px] max-[600px]:pb-[60px]"
    >
      <div className="mx-auto max-w-content">
        <div className="mb-[17px] flex items-center gap-[9px] pt-[7px] max-[600px]:flex-wrap">
          <span className="font-heading text-[13px] text-clay">
            SOURASHTRA STUDIES
          </span>
          <span className="h-px w-[19px] bg-[#c9c4ba]" />
          <span className="text-[11px] tracking-[.12em] text-muted">
            A READING LIST
          </span>
        </div>
        <div className="mb-8 flex items-end justify-between gap-6 max-[600px]:items-start">
          <div>
            <h1
              className="m-0 font-heading text-[clamp(40px,5vw,58px)] font-normal leading-[1.12] tracking-[-.05em]"
              id="research-title"
            >
              Sourashtra <em className="text-moss">research</em>
            </h1>
            <p className="mt-3 max-w-[670px] text-[16px] leading-[1.75] text-[#57534e] max-[600px]:text-[15px]">
              A growing reading list on the language, history, and culture of
              Sourashtrians—bringing together scholarship across generations.
            </p>
            <p className="mt-2 max-w-[670px] text-[13px] leading-[1.7] text-muted">
              Open PDF scans and dataset files are linked where available;
              catalog links help locate copies of the other works.
            </p>
          </div>
          <span className="hidden shrink-0 border-l border-line pl-5 text-right text-[11px] leading-[1.7] tracking-[.1em] text-muted sm:block">
            {String(researchItems.length).padStart(2, "0")}
            <br />
            REFERENCES
          </span>
        </div>

        <ResearchExplorer items={researchItems} />
      </div>
    </section>
  );
}
