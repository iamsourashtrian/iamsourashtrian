import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Usability and acceptable use policy",
  description: "Accessibility commitments and responsible use rules for the community website.",
};

export default function AcceptableUsePolicyPage() {
  return (
    <article className="px-[clamp(24px,10vw,150px)] pt-[58px] pb-[90px] max-[600px]:px-[22px] max-[600px]:pt-[42px] max-[600px]:pb-[58px]">
      <div className="mx-auto max-w-[820px]">
        <span className="text-[11px] tracking-[.12em] text-clay">POLICY</span>
        <h1 className="mt-3 font-heading text-[clamp(40px,6vw,58px)] font-normal leading-[1.12] tracking-[-.05em]">Usability &amp; <em className="text-moss">acceptable use</em></h1>
        <p className="mt-4 text-[14px] text-muted">Effective 10 December 2026 · Last updated 10 December 2026</p>
        <div className="mt-9 grid gap-8 text-[15px] leading-[1.85] text-[#625e57]">
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Accessibility commitment</h2><p className="mt-2">We aim to make pages readable on mobile and desktop, maintain clear text and navigation, support Indic scripts and diacritics, and improve usability based on feedback. Accessibility is an ongoing process rather than a single completed check.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Responsible use</h2><p className="mt-2">Use the website respectfully and lawfully. Do not harass or discriminate against people or groups, impersonate others, submit malware or spam, attempt to bypass security, scrape private records, overload the service, or interfere with another person’s contribution or access.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Research and submissions</h2><p className="mt-2">Do not present invented or plagiarized research as established fact. Label conjecture, distinguish community memory from documented evidence, and cite sources where available. Contributors should submit only material they have permission to share and should respect privacy and copyright.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Contributor standards</h2><p className="mt-2">Submissions may be reviewed for accuracy, respectful language, formatting, citations, permissions, and relevance. The editorial team may ask for revision or decline a submission. Approved publication does not authorize re-publication for commercial use.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Reporting problems</h2><p className="mt-2">Report broken links, script or display problems, harmful content, suspected privacy issues, or policy violations through the <Link className="text-moss underline underline-offset-4" href="/#community-feedback">contact section</Link>. Repeated or serious misuse may result in rejected submissions, removed content, or blocked access where technically and legally appropriate.</p></section>
        </div>
      </div>
    </article>
  );
}
