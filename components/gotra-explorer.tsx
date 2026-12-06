"use client";

import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Gotra } from "@/data/gotras";

export default function GotraExplorer({ gotras }: { gotras: Gotra[] }) {
  const [search, setSearch] = useState("");
  const groups = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = gotras.filter(
      (gotra) =>
        !query ||
        `${gotra.name} ${gotra.ghanam}`.toLowerCase().includes(query),
    );

    return Array.from(new Set(matches.map((gotra) => gotra.ghanam))).map(
      (ghanam) => ({
        name: ghanam,
        gotras: matches.filter((gotra) => gotra.ghanam === ghanam),
      }),
    );
  }, [gotras, search]);
  const visibleCount = groups.reduce(
    (count, group) => count + group.gotras.length,
    0,
  );

  return (
    <div className="mx-auto max-w-[1180px]">
      <div className="flex min-h-[52px] items-center justify-between gap-[15px] border-b border-line pt-[9px] pb-[13px] max-[600px]:items-stretch max-[600px]:flex-col max-[600px]:gap-[9px]">
        <label className="flex min-h-10 w-[min(100%,350px)] items-center gap-[9px] border border-[#dedbd4] bg-paper px-3 text-moss max-[600px]:w-full">
          <Search aria-hidden="true" size={17} />
          <input
            aria-label="Search gotra names"
            className="w-full min-w-0 border-0 bg-transparent text-[14px] text-ink outline-none placeholder:text-[#8d887f]"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search a gotra name"
            type="search"
            value={search}
          />
        </label>
        <span aria-live="polite" className="text-[12px] tracking-[.1em] text-muted">
          {visibleCount} {visibleCount === 1 ? "name" : "names"}
        </span>
      </div>

      {groups.length > 0 ? (
        groups.map((group, groupIndex) => (
          <section
            aria-labelledby={`gotra-group-${groupIndex}`}
            className="mt-[31px]"
            key={group.name}
          >
            <div className="mb-[13px] flex items-baseline gap-[10px] border-b border-[#dedbd4] pb-[10px]">
              <span className="font-heading text-[13px] text-clay">
                {String(groupIndex + 1).padStart(2, "0")}
              </span>
              <h2 className="m-0 font-heading text-[23px] font-normal tracking-[-.025em] text-ink max-[600px]:text-[20px]" id={`gotra-group-${groupIndex}`}>{group.name}</h2>
              <span className="ml-auto text-[12px] tracking-[.1em] text-muted">
                {String(group.gotras.length).padStart(2, "0")}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-[11px] max-[820px]:grid-cols-3 max-[600px]:grid-cols-2 max-[600px]:gap-2">
              {group.gotras.map((gotra) => (
                <Link
                  className="relative flex min-h-[108px] min-w-0 flex-col justify-between gap-[10px] border border-[#e1ded6] bg-paper py-[14px] pr-[39px] pl-[15px] transition duration-200 hover:-translate-y-0.5 hover:border-[#cfc9bd] hover:shadow-[0_9px_22px_rgba(32,29,25,.055)] max-[600px]:min-h-[96px] max-[600px]:py-3 max-[600px]:pr-[31px] max-[600px]:pl-3"
                  href={`/gotras/${gotra.slug}`}
                  key={gotra.slug}
                >
                  <span className="text-[11px] uppercase tracking-[.07em] text-muted">{group.name}</span>
                  <span className="font-heading text-[18px] leading-[1.25]">{gotra.name}</span>
                  <span aria-hidden="true" className="absolute right-3 bottom-[13px] text-moss max-[600px]:right-[9px] max-[600px]:bottom-[11px]">
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="min-h-40 py-[35px] text-muted" role="status">
          <span className="text-[11px] tracking-[.12em]">NO MATCHING GOTRAS</span>
          <p className="my-[9px] font-heading text-lg">Check the spelling or try a shorter search.</p>
        </div>
      )}
    </div>
  );
}
