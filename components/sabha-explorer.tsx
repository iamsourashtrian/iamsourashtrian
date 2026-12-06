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
    <div className="mx-auto max-w-[1180px]">
      <div className="flex min-h-[52px] items-center justify-between gap-[15px] border-b border-line pt-[9px] pb-[13px] max-[600px]:items-stretch max-[600px]:flex-col max-[600px]:gap-[9px]">
        <label className="flex min-h-10 w-[min(100%,350px)] items-center gap-[9px] border border-[#dedbd4] bg-paper px-3 text-moss max-[600px]:w-full">
          <Search aria-hidden="true" size={17} />
          <input
            className="min-w-0 flex-1 border-0 bg-transparent text-[14px] text-ink outline-none placeholder:text-[#8d887f]"
            aria-label="Search Sabhas by name, location or public contact"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search Sabha, country, city or public contact"
            type="search"
            value={search}
          />
        </label>
        <span aria-live="polite" className="text-[12px] tracking-[.1em] text-muted">
          {visibleCount} {visibleCount === 1 ? "Sabha" : "Sabhas"}
        </span>
      </div>

      {sabhas.length === 0 ? (
        <div className="grid min-h-[220px] place-content-center justify-items-center border border-[#e1ded6] bg-gradient-to-br from-white to-[#f4f2ec] px-7 py-[43px] text-center max-[600px]:min-h-[190px] max-[600px]:px-5 max-[600px]:py-[31px]" role="status">
          <span className="text-[11px] tracking-[.12em] text-clay">DIRECTORY IN PROGRESS</span>
          <h2 className="mt-3 font-heading text-[clamp(24px,3vw,32px)] font-normal">Sabha listings will appear here.</h2>
          <p className="mt-2.5 max-w-[540px] text-[15px] leading-[1.8] text-[#625e57]">
            We are preparing verified community listings. No Sabhas have been
            added yet.
          </p>
        </div>
      ) : groups.length > 0 ? (
        groups.map((country, countryIndex) => (
          <section
            aria-labelledby={`sabha-country-${countryIndex}`}
            className="mt-[38px]"
            key={country.name}
          >
            <div className="mb-[13px] flex items-baseline gap-[10px] border-b border-[#dedbd4] pb-[10px]">
              <span className="font-heading text-[13px] text-clay">
                {String(countryIndex + 1).padStart(2, "0")}
              </span>
              <h2 id={`sabha-country-${countryIndex}`}>{country.name}</h2>
              <span className="ml-auto text-[12px] tracking-[.1em] text-muted">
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
              <section className="mt-5 ml-6 max-[820px]:ml-4 max-[600px]:ml-0" key={region.name}>
                <h3 className="mb-[14px] font-heading text-[21px] font-normal text-moss">{region.name}</h3>
                {region.cities.map((city) => (
                  <div className="mt-5" key={city.name}>
                    <h4 className="mb-[10px] flex items-center gap-[7px] text-[14px] font-medium text-[#625e57]">
                      <MapPin aria-hidden="true" size={15} />
                      {city.name}
                    </h4>
                    <div className="grid grid-cols-3 gap-[14px] max-[820px]:grid-cols-2 max-[600px]:grid-cols-1">
                      {city.sabhas.map((sabha) => (
                        <article
                          className={`min-w-0 border border-[#e1ded6] bg-gradient-to-br from-white via-paper to-[#f3f1ea] p-[22px] shadow-[0_7px_21px_rgba(32,29,25,.045),inset_0_1px_0_rgba(255,255,255,.9)] max-[600px]:p-[18px]${sabha.isSample ? " border-dashed" : ""}`}
                          key={sabha.id}
                        >
                          <span className="inline-block border border-[#e3d3bb] bg-[#f7f0e5] px-2 py-[5px] text-[12px] font-semibold tracking-[.08em] text-[#825a2d]">
                            {sabha.isSample
                              ? "SAMPLE — NOT A REAL LISTING"
                              : "SOURASHTRA SABHA"}
                          </span>
                          <h2 className="mt-2 font-heading text-[23px] font-normal leading-[1.3] max-[600px]:text-[21px]">{sabha.name}</h2>
                          <div className="mt-[15px] grid gap-[9px]">
                            {sabha.generalPhone && (
                              <a className="flex items-center gap-2 break-all text-[14px] text-[#625e57]" href={`tel:${sabha.generalPhone}`}>
                                <Phone aria-hidden="true" size={15} />
                                General: {sabha.generalPhone}
                              </a>
                            )}
                            {sabha.generalEmail && (
                              <a className="flex items-center gap-2 break-all text-[14px] text-[#625e57]" href={`mailto:${sabha.generalEmail}`}>
                                <Mail aria-hidden="true" size={15} />
                                {sabha.generalEmail}
                              </a>
                            )}
                            {sabha.keyPerson?.publicContactApproved && (
                              <div className="mt-1.5 grid gap-2 border-l-2 border-moss bg-[#f1efe9] p-3">
                                <span className="text-[12px] tracking-[.1em] text-muted">PUBLIC KEY CONTACT</span>
                                <strong className="text-[15px] font-semibold">{sabha.keyPerson.name}</strong>
                                {sabha.keyPerson.phone && (
                                  <a className="flex items-center gap-2 break-all text-[14px] text-[#625e57]" href={`tel:${sabha.keyPerson.phone}`}>
                                    <Phone aria-hidden="true" size={15} />
                                    {sabha.keyPerson.phone}
                                  </a>
                                )}
                                {sabha.keyPerson.email && (
                                  <a className="flex items-center gap-2 break-all text-[14px] text-[#625e57]" href={`mailto:${sabha.keyPerson.email}`}>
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
        <div className="min-h-40 py-[35px] text-muted" role="status">
          <span className="text-[11px] tracking-[.12em]">NO MATCHING SABHAS</span>
          <p className="my-[9px] font-heading text-lg">Try a different name, location, or public contact detail.</p>
        </div>
      )}
    </div>
  );
}
