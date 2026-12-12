import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import HallOfFame from "@/components/hall-of-fame";
import { hallOfFameEntries } from "@/data/hall-of-fame";

export const metadata: Metadata = {
  title: "Hall of fame",
  description:
    "Discover the historical figures and guild traditions that shaped Sourashtra culture.",
};

export default function HallOfFamePage() {
  return (
    <article className="pb-20 max-[600px]:pb-[55px]">
      <header className="px-6 pt-[34px] pb-[30px] text-center max-[600px]:px-[22px] max-[600px]:pt-6">
        <Link
          className="mx-auto mb-10 flex w-full max-w-[1100px] items-center gap-[9px] text-left text-[13px] text-muted hover:text-moss max-[600px]:mb-8"
          href="/"
        >
          <ArrowLeft aria-hidden="true" size={15} />
          BACK TO HOME
        </Link>
        <span className="text-[11px] tracking-[.12em] text-clay">
          CELEBRATING OUR PEOPLE
        </span>
        <h1 className="mt-3 font-heading text-[clamp(42px,6vw,66px)] font-normal leading-[1.13] tracking-[-.05em] max-[600px]:text-[clamp(39px,10vw,54px)]">
          Hall of fame
        </h1>
        <p className="mx-auto mt-3 max-w-[540px] text-[16px] leading-[1.75] text-[#716d65]">
          From ancient guild roots to modern cultural icons, remember the
          people and traditions that shaped our community.
        </p>
      </header>

      <section aria-label="Search community achievements">
        <HallOfFame entries={hallOfFameEntries} />
      </section>

      <p className="mx-auto mt-12 max-w-[900px] px-6 text-[13px] leading-[1.8] text-muted max-[600px]:mx-[22px] max-[600px]:px-0">
        Historical details are presented from community-provided notes. Dates
        and attributions should be checked against primary sources, including
        Epigraphia Indica and Corpus Inscriptionum Indicarum.
      </p>
    </article>
  );
}
