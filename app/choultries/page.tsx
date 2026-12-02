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
      className="gotra-directory community-directory-page"
    >
      <div className="gotra-directory-heading">
        <div className="intro-marker archive-marker">
          <span className="section-index">PLACES &amp; COMMUNITY</span>
          <span className="marker-line" />
          <span className="section-eyebrow">CHOULTRY DIRECTORY</span>
        </div>
        <div className="gotra-title-row">
          <div>
            <h1 id="choultries-title">
              Community <em>choultries</em>
            </h1>
            <p>
              Find a choultry and its address, PIN code, and nearby landmark.
              Listings are added after details are checked.
            </p>
          </div>
          <span className="gotra-total">
            <strong>{String(choultries.length).padStart(2, "0")}</strong>
            LISTINGS
          </span>
        </div>
      </div>
      <ChoultryExplorer choultries={choultries} />
      <p className="gotra-source-note">
        The visible entries are sample cards to demonstrate the directory
        format, not verified locations. Replace them with confirmed community
        listings before sharing location details.
      </p>
    </section>
  );
}
