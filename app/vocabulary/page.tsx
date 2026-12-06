import type { Metadata } from "next";
import SourashtraVocabularyExplorer from "@/components/sourashtra-vocabulary-explorer";
import { sourashtraVocabulary } from "@/data/sourashtra-vocabulary";

export const metadata: Metadata = {
  title: "Sourashtra vocabulary",
  description:
    "Browse and search Sourashtra vocabulary alphabetically, with syllables and meanings.",
};

export default function VocabularyPage() {
  return (
    <section
      aria-labelledby="vocabulary-title"
      className="border-t border-line bg-[#f6f5f1] px-[clamp(35px,8vw,120px)] pt-[72px] pb-[86px] max-[820px]:px-[7vw] max-[600px]:px-[22px] max-[600px]:pt-[53px] max-[600px]:pb-[60px]"
    >
      <div className="mx-auto mb-8 max-w-content max-[600px]:mb-[25px]">
        <div className="mb-[17px] flex items-center gap-[9px] pt-[7px] max-[600px]:gap-[7px]">
          <span className="font-heading text-[13px] text-clay">LANGUAGE &amp; HERITAGE</span>
          <span className="h-px w-[19px] bg-[#c9c4ba]" />
          <span className="text-[11px] tracking-[.12em] text-muted max-[600px]:text-[10px]">A GROWING WORD LIST</span>
        </div>
        <div className="flex items-end justify-between gap-[25px] max-[600px]:items-start max-[600px]:gap-[14px]">
          <div>
            <h1
              className="m-0 font-heading text-[clamp(40px,5vw,58px)] font-normal leading-[1.12] tracking-[-.05em] max-[600px]:text-[43px]"
              id="vocabulary-title"
            >
              Sourashtra <em>vocabulary</em>
            </h1>
            <p className="mt-3 max-w-[600px] text-[16px] leading-[1.75] text-[#57534e] max-[600px]:text-[15px]">
              Explore words alphabetically, search by word or meaning, and see
              how each word breaks into syllables.
            </p>
          </div>
          <span className="grid flex-none justify-items-end text-[11px] tracking-[.13em] text-muted max-[600px]:mt-0 max-[600px]:text-[10px]">
            <strong className="font-heading text-[40px] font-normal leading-[1.15] tracking-[-.04em] text-moss max-[600px]:text-[31px]">{String(sourashtraVocabulary.length).padStart(2, "0")}</strong>
            SAMPLE WORDS
          </span>
        </div>
      </div>

      <SourashtraVocabularyExplorer entries={sourashtraVocabulary} />

      <p className="mx-auto mt-8 max-w-content border-l-2 border-clay/60 pl-4 text-[14px] leading-[1.75] text-[#625e57]">
        These entries are placeholders to demonstrate the vocabulary layout;
        they are not verified Sourashtra words or definitions. Replace them
        with reviewed community contributions before publication.
      </p>
    </section>
  );
}
