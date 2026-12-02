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
    <div className="gotra-explorer">
      <div className="gotra-controls">
        <label className="gotra-search">
          <Search aria-hidden="true" size={17} />
          <input
            aria-label="Search gotra names"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search a gotra name"
            type="search"
            value={search}
          />
        </label>
        <span aria-live="polite" className="gotra-result-count">
          {visibleCount} {visibleCount === 1 ? "name" : "names"}
        </span>
      </div>

      {groups.length > 0 ? (
        groups.map((group, groupIndex) => (
          <section
            aria-labelledby={`gotra-group-${groupIndex}`}
            className="gotra-group"
            key={group.name}
          >
            <div className="gotra-group-heading">
              <span className="section-index">
                {String(groupIndex + 1).padStart(2, "0")}
              </span>
              <h2 id={`gotra-group-${groupIndex}`}>{group.name}</h2>
              <span className="gotra-group-count">
                {String(group.gotras.length).padStart(2, "0")}
              </span>
            </div>
            <div className="gotra-card-grid">
              {group.gotras.map((gotra) => (
                <Link
                  className="gotra-card"
                  href={`/gotras/${gotra.slug}`}
                  key={gotra.slug}
                >
                  <span className="gotra-card-group">{group.name}</span>
                  <span className="gotra-card-name">{gotra.name}</span>
                  <span aria-hidden="true" className="gotra-card-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="gotra-empty" role="status">
          <span className="section-eyebrow">NO MATCHING GOTRAS</span>
          <p>Check the spelling or try a shorter search.</p>
        </div>
      )}
    </div>
  );
}
