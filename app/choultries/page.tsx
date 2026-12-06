import type { Metadata } from "next";
import ChoultryExplorer from "@/components/choultry-explorer";
import { choultries } from "@/data/choultries";

export const metadata: Metadata = {
  title: "Choultry directory",
  description:
    "Find community choultries by name, address, PIN code, and nearby landmark.",
};

export default function ChoultriesPage() {
  return (
    <section
      aria-labelledby="choultries-title"
      className="border-t border-line bg-[#f6f5f1] px-[clamp(35px,8vw,120px)] pt-[72px] pb-[86px] max-[820px]:px-[7vw] max-[600px]:px-[22px] max-[600px]:pt-[53px] max-[600px]:pb-[60px]"
    >
      <div className="mx-auto mb-8 max-w-content max-[600px]:mb-[25px]">
        <div className="mb-[17px] flex items-center gap-[9px] pt-[7px] max-[600px]:gap-[7px]">
          <span className="font-heading text-[13px] text-clay">PLACES &amp; COMMUNITY</span>
          <span className="h-px w-[19px] bg-[#c9c4ba]" />
          <span className="text-[11px] tracking-[.12em] text-muted max-[600px]:text-[10px]">CHOULTRY DIRECTORY</span>
        </div>
        <div className="flex items-end justify-between gap-[25px] max-[600px]:items-start max-[600px]:gap-[14px]">
          <div>
            <h1 className="m-0 font-heading text-[clamp(40px,5vw,58px)] font-normal leading-[1.12] tracking-[-.05em] max-[600px]:text-[43px]" id="choultries-title">
              Community <em>choultries</em>
            </h1>
            <p className="mt-3 max-w-[560px] text-[16px] leading-[1.75] text-[#57534e] max-[600px]:text-[15px]">
              Find a choultry and its address, PIN code, and nearby landmark.
              Listings are added after details are checked.
            </p>
          </div>
          <span className="grid flex-none justify-items-end text-[11px] tracking-[.13em] text-muted max-[600px]:mt-0 max-[600px]:text-[10px]">
            <strong className="font-heading text-[40px] font-normal leading-[1.15] tracking-[-.04em] text-moss max-[600px]:text-[31px]">{String(choultries.length).padStart(2, "0")}</strong>
            LISTINGS
          </span>
        </div>
      </div>
      <ChoultryExplorer choultries={choultries} />
      <p className="mx-auto mt-[27px] max-w-content border-t border-[#dedbd4] pt-[13px] text-[13px] leading-[1.7] text-muted max-[600px]:mt-[22px] max-[600px]:text-[12px]">
        The visible entries are sample cards to demonstrate the directory
        format, not verified locations. Replace them with confirmed community
        listings before sharing location details.
      </p>
    </section>
  );
}
