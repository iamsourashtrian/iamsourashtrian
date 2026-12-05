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
      className="gotra-directory community-directory-page"
    >
      <div className="gotra-directory-heading">
        <div className="intro-marker archive-marker">
          <span className="section-index">PEOPLE &amp; CONNECTION</span>
          <span className="marker-line" />
          <span className="section-eyebrow">GLOBAL SABHA DIRECTORY</span>
        </div>
        <div className="gotra-title-row">
          <div>
            <h1 id="sabhas-title">
              Sourashtra <em>Sabhas</em>
            </h1>
            <p>
              Browse community Sabhas by country, state or region, and city.
              Contact details are shown only when approved for public listing.
            </p>
          </div>
          <span className="gotra-total">
            <strong>{String(publicSabhas.length).padStart(2, "0")}</strong>
            LISTINGS
          </span>
        </div>
      </div>
      <SabhaExplorer sabhas={publicSabhas} />
      <p className="gotra-source-note">
        The visible entries are sample cards to demonstrate the directory
        format, not real Sabha listings.{" "}
        Personal contact details are published only with the contact
        person&apos;s explicit permission. Please let us know if public
        information needs correction or removal.
      </p>
    </section>
  );
}
