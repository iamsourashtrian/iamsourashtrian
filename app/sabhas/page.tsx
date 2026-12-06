import type { Metadata } from "next";
import SabhaExplorer from "@/components/sabha-explorer";
import { sabhas } from "@/data/sabhas";

export const metadata: Metadata = {
  title: "Global Sabha directory",
  description:
    "Find Sourashtra Sabhas around the world, grouped by country, region, and city.",
};

export default function SabhasPage() {
  const publicSabhas = sabhas.map(({ keyPerson, ...sabha }) => ({
    ...sabha,
    keyPerson: keyPerson?.publicContactApproved ? keyPerson : undefined,
  }));

  return (
    <section
      aria-labelledby="sabhas-title"
      className="border-t border-line bg-[#f6f5f1] px-[clamp(35px,8vw,120px)] pt-[72px] pb-[86px] max-[820px]:px-[7vw] max-[600px]:px-[22px] max-[600px]:pt-[53px] max-[600px]:pb-[60px]"
    >
      <div className="mx-auto mb-8 max-w-content max-[600px]:mb-[25px]">
        <div className="mb-[17px] flex items-center gap-[9px] pt-[7px] max-[600px]:gap-[7px]">
          <span className="font-heading text-[13px] text-clay">PEOPLE &amp; CONNECTION</span>
          <span className="h-px w-[19px] bg-[#c9c4ba]" />
          <span className="text-[11px] tracking-[.12em] text-muted max-[600px]:text-[10px]">GLOBAL SABHA DIRECTORY</span>
        </div>
        <div className="flex items-end justify-between gap-[25px] max-[600px]:items-start max-[600px]:gap-[14px]">
          <div>
            <h1 className="m-0 font-heading text-[clamp(40px,5vw,58px)] font-normal leading-[1.12] tracking-[-.05em] max-[600px]:text-[43px]" id="sabhas-title">
              Sourashtra <em>Sabhas</em>
            </h1>
            <p className="mt-3 max-w-[560px] text-[16px] leading-[1.75] text-[#57534e] max-[600px]:text-[15px]">
              Browse community Sabhas by country, state or region, and city.
              Contact details are shown only when approved for public listing.
            </p>
          </div>
          <span className="grid flex-none justify-items-end text-[11px] tracking-[.13em] text-muted max-[600px]:mt-0 max-[600px]:text-[10px]">
            <strong className="font-heading text-[40px] font-normal leading-[1.15] tracking-[-.04em] text-moss max-[600px]:text-[31px]">{String(publicSabhas.length).padStart(2, "0")}</strong>
            LISTINGS
          </span>
        </div>
      </div>
      <SabhaExplorer sabhas={publicSabhas} />
      <p className="mx-auto mt-[27px] max-w-content border-t border-[#dedbd4] pt-[13px] text-[13px] leading-[1.7] text-muted max-[600px]:mt-[22px] max-[600px]:text-[12px]">
        The visible entries are sample cards to demonstrate the directory
        format, not real Sabha listings.{" "}
        Personal contact details are published only with the contact
        person&apos;s explicit permission. Please let us know if public
        information needs correction or removal.
      </p>
    </section>
  );
}
