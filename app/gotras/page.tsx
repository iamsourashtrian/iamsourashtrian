import type { Metadata } from "next";
import GotraExplorer from "@/components/gotra-explorer";
import { gotras } from "@/data/gotras";

export const metadata: Metadata = {
  title: "Gotra directory",
  description:
    "Search the Sourashtra gotra directory and explore each gotra by its ghanam.",
};

export default function GotrasPage() {
  return (
    <section aria-labelledby="gotras-title" className="gotra-directory">
      <div className="gotra-directory-heading">
        <div className="intro-marker archive-marker">
          <span className="section-index">FAMILY &amp; TRADITION</span>
          <span className="marker-line" />
          <span className="section-eyebrow">A COMMUNITY GOTRA DIRECTORY</span>
        </div>
        <div className="gotra-title-row">
          <div>
            <h1 id="gotras-title">
              The <em>gotras</em>
            </h1>
            <p>
              Browse the community list by ghanam or search for a gotra name.
              Select a card to open its individual page.
            </p>
          </div>
          <span className="gotra-total">
            <strong>{String(gotras.length).padStart(2, "0")}</strong>
            GOTRA NAMES
          </span>
        </div>
      </div>
      <GotraExplorer gotras={gotras} />
      <p className="gotra-source-note">
        English spellings follow the names provided for this community list.
        Individual lineage meanings and associations can be added when verified
        details are available.
      </p>
    </section>
  );
}
