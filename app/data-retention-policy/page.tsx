import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Data retention policy",
  description: "How long the website retains community records and personal information.",
};

export default function DataRetentionPolicyPage() {
  return (
    <article className="px-[clamp(24px,10vw,150px)] pt-[58px] pb-[90px] max-[600px]:px-[22px] max-[600px]:pt-[42px] max-[600px]:pb-[58px]">
      <div className="mx-auto max-w-[820px]">
        <span className="text-[11px] tracking-[.12em] text-clay">POLICY</span>
        <h1 className="mt-3 font-heading text-[clamp(40px,6vw,58px)] font-normal leading-[1.12] tracking-[-.05em]">Data <em className="text-moss">retention</em></h1>
        <p className="mt-4 text-[14px] text-muted">Effective 10 December 2026 · Last updated 10 December 2026</p>
        <div className="mt-9 grid gap-8 text-[15px] leading-[1.85] text-[#625e57]">
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Purpose limitation</h2><p className="mt-2">Personal information is retained only as needed for the purpose for which it was collected, an active community request, a legal obligation, or a time-limited security or audit need. We periodically review stored records and remove stale or duplicate information.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Retention by category</h2><div className="mt-3 overflow-x-auto"><table className="w-full min-w-[620px] border-collapse text-[14px]"><thead><tr className="border-b border-line text-left text-[11px] uppercase tracking-[.08em] text-clay"><th className="py-3 pr-4">Record</th><th className="py-3 pr-4">Retention approach</th><th className="py-3">After use or request</th></tr></thead><tbody><tr className="border-b border-line align-top"><td className="py-3 pr-4 font-medium text-ink">Community submissions</td><td className="py-3 pr-4">While review is active and, where published, for the life of the approved public attribution.</td><td className="py-3">Unpublished or declined drafts are deleted when the work is resolved and no longer needed, subject to any contributor request.</td></tr><tr className="border-b border-line align-top"><td className="py-3 pr-4 font-medium text-ink">Published contributor profiles</td><td className="py-3 pr-4">Retained while the published work remains available and attribution is useful.</td><td className="py-3">A profile, contact link, or personal details may be removed or anonymized on request, subject to editorial and historical records.</td></tr><tr className="border-b border-line align-top"><td className="py-3 pr-4 font-medium text-ink">Privacy and grievance requests</td><td className="py-3 pr-4">Only for resolution and a limited compliance or audit period.</td><td className="py-3">Records are securely deleted when no longer needed unless law requires longer retention.</td></tr><tr className="border-b border-line align-top"><td className="py-3 pr-4 font-medium text-ink">Analytics and security logs</td><td className="py-3 pr-4">For aggregate reporting and time-limited abuse prevention.</td><td className="py-3">Retained according to the configured provider settings and deleted or aggregated automatically.</td></tr></tbody></table></div></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Deletion and anonymization</h2><p className="mt-2">Valid deletion requests are processed across active form, website, and public-content records where we control them. Publication cache or hosting systems may take time to update. Anonymous aggregates without identifying details may be retained for community reporting.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Requests and review</h2><p className="mt-2">Use the <Link className="text-moss underline underline-offset-4" href="/#community-feedback">contact section</Link> for deletion or correction requests. This policy will be reviewed annually or when the website adds a new data source or storage process.</p></section>
        </div>
      </div>
    </article>
  );
}
