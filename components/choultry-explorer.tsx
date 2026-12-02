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
    <div className="community-directory-explorer">
      <div className="gotra-controls">
        <label className="gotra-search">
          <Search aria-hidden="true" size={17} />
          <input
            aria-label="Search choultries"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, address, PIN code or landmark"
            type="search"
            value={search}
          />
        </label>
        <span aria-live="polite" className="gotra-result-count">
          {matches.length} {matches.length === 1 ? "place" : "places"}
        </span>
      </div>

      {choultries.length === 0 ? (
        <div className="community-directory-empty" role="status">
          <span className="section-eyebrow">DIRECTORY IN PROGRESS</span>
          <h2>Choultry listings will appear here.</h2>
          <p>
            We are preparing verified community listings. No locations have
            been added yet.
          </p>
        </div>
      ) : matches.length > 0 ? (
        <div className="community-directory-card-grid">
          {matches.map((choultry) => (
            <article
              className={`community-directory-card${choultry.isSample ? " community-directory-card-sample" : ""}`}
              key={choultry.id}
            >
              <span className="community-directory-card-label">
                {choultry.isSample ? "SAMPLE — NOT A REAL LISTING" : "CHOULTRY"}
              </span>
              <h2>{choultry.name}</h2>
              <dl>
                <div>
                  <dt>Address</dt>
                  <dd>{choultry.address}</dd>
                </div>
                <div>
                  <dt>PIN code</dt>
                  <dd>{choultry.pinCode}</dd>
                </div>
                <div>
                  <dt>Landmark</dt>
                  <dd>{choultry.landmark}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      ) : (
        <div className="gotra-empty" role="status">
          <span className="section-eyebrow">NO MATCHING CHOULTRIES</span>
          <p>Try a different name, address, PIN code, or landmark.</p>
        </div>
      )}
    </div>
  );
}
