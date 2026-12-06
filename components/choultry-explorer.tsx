"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Choultry } from "@/data/choultries";

export default function ChoultryExplorer({
  choultries,
}: {
  choultries: Choultry[];
}) {
  const [search, setSearch] = useState("");
  const matches = useMemo(() => {
    const query = search.trim().toLowerCase();
    return choultries.filter((choultry) =>
      `${choultry.name} ${choultry.address} ${choultry.pinCode} ${choultry.landmark}`
        .toLowerCase()
        .includes(query),
    );
  }, [choultries, search]);

  return (
    <div className="mx-auto max-w-[1180px]">
      <div className="flex min-h-[52px] items-center justify-between gap-[15px] border-b border-line pt-[9px] pb-[13px] max-[600px]:items-stretch max-[600px]:flex-col max-[600px]:gap-[9px]">
        <label className="flex min-h-10 w-[min(100%,350px)] items-center gap-[9px] border border-[#dedbd4] bg-paper px-3 text-moss max-[600px]:w-full">
          <Search aria-hidden="true" size={17} />
          <input
            aria-label="Search choultries"
            className="min-w-0 flex-1 border-0 bg-transparent text-[14px] text-ink outline-none placeholder:text-[#8d887f]"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, address, PIN code or landmark"
            type="search"
            value={search}
          />
        </label>
        <span aria-live="polite" className="text-[12px] tracking-[.1em] text-muted">
          {matches.length} {matches.length === 1 ? "place" : "places"}
        </span>
      </div>

      {choultries.length === 0 ? (
        <div className="grid min-h-[220px] place-content-center justify-items-center border border-[#e1ded6] bg-gradient-to-br from-white to-[#f4f2ec] px-7 py-[43px] text-center max-[600px]:min-h-[190px] max-[600px]:px-5 max-[600px]:py-[31px]" role="status">
          <span className="text-[11px] tracking-[.12em] text-clay">DIRECTORY IN PROGRESS</span>
          <h2 className="mt-3 font-heading text-[clamp(24px,3vw,32px)] font-normal">Choultry listings will appear here.</h2>
          <p className="mt-2.5 max-w-[540px] text-[15px] leading-[1.8] text-[#625e57]">
            We are preparing verified community listings. No locations have
            been added yet.
          </p>
        </div>
      ) : matches.length > 0 ? (
        <div className="grid grid-cols-3 gap-[14px] max-[820px]:grid-cols-2 max-[600px]:grid-cols-1">
          {matches.map((choultry) => (
            <article
              className={`min-w-0 border border-[#e1ded6] bg-gradient-to-br from-white via-paper to-[#f3f1ea] p-[22px] shadow-[0_7px_21px_rgba(32,29,25,.045),inset_0_1px_0_rgba(255,255,255,.9)] max-[600px]:p-[18px]${choultry.isSample ? " border-dashed" : ""}`}
              key={choultry.id}
            >
              <span className="inline-block border border-[#e3d3bb] bg-[#f7f0e5] px-2 py-[5px] text-[12px] font-semibold tracking-[.08em] text-[#825a2d]">
                {choultry.isSample ? "SAMPLE — NOT A REAL LISTING" : "CHOULTRY"}
              </span>
              <h2 className="mt-2 font-heading text-[23px] font-normal leading-[1.3] max-[600px]:text-[21px]">{choultry.name}</h2>
              <dl className="mt-[17px] grid gap-3">
                <div className="border-t border-line pt-[10px]">
                  <dt className="text-[12px] uppercase tracking-[.08em] text-muted">Address</dt>
                  <dd className="mt-1 break-words text-[14px] leading-[1.65] text-[#393630]">{choultry.address}</dd>
                </div>
                <div className="border-t border-line pt-[10px]">
                  <dt className="text-[12px] uppercase tracking-[.08em] text-muted">PIN code</dt>
                  <dd className="mt-1 break-words text-[14px] leading-[1.65] text-[#393630]">{choultry.pinCode}</dd>
                </div>
                <div className="border-t border-line pt-[10px]">
                  <dt className="text-[12px] uppercase tracking-[.08em] text-muted">Landmark</dt>
                  <dd className="mt-1 break-words text-[14px] leading-[1.65] text-[#393630]">{choultry.landmark}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      ) : (
        <div className="min-h-40 py-[35px] text-muted" role="status">
          <span className="text-[11px] tracking-[.12em]">NO MATCHING CHOULTRIES</span>
          <p className="my-[9px] font-heading text-lg">Try a different name, address, PIN code, or landmark.</p>
        </div>
      )}
    </div>
  );
}
