"use client";

import { Mail, MapPin, Phone, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Sabha } from "@/data/sabhas";

type SabhaCityGroup = {
  name: string;
  sabhas: Sabha[];
};

type SabhaRegionGroup = {
  name: string;
  cities: SabhaCityGroup[];
};

type SabhaCountryGroup = {
  name: string;
  regions: SabhaRegionGroup[];
};

export default function SabhaExplorer({ sabhas }: { sabhas: Sabha[] }) {
  const [search, setSearch] = useState("");
  const groups = useMemo<SabhaCountryGroup[]>(() => {
    const query = search.trim().toLowerCase();
    const matches = sabhas.filter((sabha) =>
      [
        sabha.name,
        sabha.country,
        sabha.stateOrRegion,
        sabha.city,
        sabha.generalPhone,
        sabha.generalEmail,
        sabha.keyPerson?.publicContactApproved ? sabha.keyPerson.name : "",
        sabha.keyPerson?.publicContactApproved ? sabha.keyPerson.phone : "",
        sabha.keyPerson?.publicContactApproved ? sabha.keyPerson.email : "",
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query),
    );

    return Array.from(new Set(matches.map((sabha) => sabha.country))).map(
      (country) => ({
        name: country,
        regions: Array.from(
          new Set(
            matches
              .filter((sabha) => sabha.country === country)
              .map((sabha) => sabha.stateOrRegion || "Other regions"),
          ),
        ).map((region) => ({
          name: region,
          cities: Array.from(
            new Set(
              matches
                .filter(
                  (sabha) =>
                    sabha.country === country &&
                    (sabha.stateOrRegion || "Other regions") === region,
                )
                .map((sabha) => sabha.city),
            ),
          ).map((city) => ({
            name: city,
            sabhas: matches.filter(
              (sabha) =>
                sabha.country === country &&
                (sabha.stateOrRegion || "Other regions") === region &&
                sabha.city === city,
            ),
          })),
        })),
      }),
    );
  }, [sabhas, search]);

  const visibleCount = groups.reduce(
    (count, country) =>
      count +
      country.regions.reduce(
        (regionCount, region) =>
          regionCount +
          region.cities.reduce((cityCount, city) => cityCount + city.sabhas.length, 0),
        0,
      ),
    0,
  );

  return (
    <div className="community-directory-explorer">
      <div className="gotra-controls">
        <label className="gotra-search">
          <Search aria-hidden="true" size={17} />
          <input
            aria-label="Search Sabhas by name, location or public contact"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search Sabha, country, city or public contact"
            type="search"
            value={search}
          />
        </label>
        <span aria-live="polite" className="gotra-result-count">
          {visibleCount} {visibleCount === 1 ? "Sabha" : "Sabhas"}
        </span>
      </div>

      {sabhas.length === 0 ? (
        <div className="community-directory-empty" role="status">
          <span className="section-eyebrow">DIRECTORY IN PROGRESS</span>
          <h2>Sabha listings will appear here.</h2>
          <p>
            We are preparing verified community listings. No Sabhas have been
            added yet.
          </p>
        </div>
      ) : groups.length > 0 ? (
        groups.map((country, countryIndex) => (
          <section
            aria-labelledby={`sabha-country-${countryIndex}`}
            className="sabha-country-group"
            key={country.name}
          >
            <div className="gotra-group-heading">
              <span className="section-index">
                {String(countryIndex + 1).padStart(2, "0")}
              </span>
              <h2 id={`sabha-country-${countryIndex}`}>{country.name}</h2>
              <span className="gotra-group-count">
                {country.regions.reduce(
                  (count, region) =>
                    count +
                    region.cities.reduce(
                      (cityCount, city) => cityCount + city.sabhas.length,
                      0,
                    ),
                  0,
                )}
              </span>
            </div>
            {country.regions.map((region) => (
              <section className="sabha-region-group" key={region.name}>
                <h3>{region.name}</h3>
                {region.cities.map((city) => (
                  <div className="sabha-city-group" key={city.name}>
                    <h4>
                      <MapPin aria-hidden="true" size={15} />
                      {city.name}
                    </h4>
                    <div className="community-directory-card-grid">
                      {city.sabhas.map((sabha) => (
                        <article
                          className={`community-directory-card${sabha.isSample ? " community-directory-card-sample" : ""}`}
                          key={sabha.id}
                        >
                          <span className="community-directory-card-label">
                            {sabha.isSample
                              ? "SAMPLE — NOT A REAL LISTING"
                              : "SOURASHTRA SABHA"}
                          </span>
                          <h2>{sabha.name}</h2>
                          <div className="sabha-contact-list">
                            {sabha.generalPhone && (
                              <a href={`tel:${sabha.generalPhone}`}>
                                <Phone aria-hidden="true" size={15} />
                                General: {sabha.generalPhone}
                              </a>
                            )}
                            {sabha.generalEmail && (
                              <a href={`mailto:${sabha.generalEmail}`}>
                                <Mail aria-hidden="true" size={15} />
                                {sabha.generalEmail}
                              </a>
                            )}
                            {sabha.keyPerson?.publicContactApproved && (
                              <div className="sabha-key-contact">
                                <span>PUBLIC KEY CONTACT</span>
                                <strong>{sabha.keyPerson.name}</strong>
                                {sabha.keyPerson.phone && (
                                  <a href={`tel:${sabha.keyPerson.phone}`}>
                                    <Phone aria-hidden="true" size={15} />
                                    {sabha.keyPerson.phone}
                                  </a>
                                )}
                                {sabha.keyPerson.email && (
                                  <a href={`mailto:${sabha.keyPerson.email}`}>
                                    <Mail aria-hidden="true" size={15} />
                                    {sabha.keyPerson.email}
                                  </a>
                                )}
                              </div>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            ))}
          </section>
        ))
      ) : (
        <div className="gotra-empty" role="status">
          <span className="section-eyebrow">NO MATCHING SABHAS</span>
          <p>Try a different name, location, or public contact detail.</p>
        </div>
      )}
    </div>
  );
}
