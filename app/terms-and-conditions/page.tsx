import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "Rules for using and contributing to the I am Sourashtrian website.",
};

export default function TermsPage() {
  return (
    <article className="px-[clamp(24px,10vw,150px)] pt-[58px] pb-[90px] max-[600px]:px-[22px] max-[600px]:pt-[42px] max-[600px]:pb-[58px]">
      <div className="mx-auto max-w-[820px]">
        <span className="text-[11px] tracking-[.12em] text-clay">POLICY</span>
        <h1 className="mt-3 font-heading text-[clamp(40px,6vw,58px)] font-normal leading-[1.12] tracking-[-.05em]">Terms &amp; <em className="text-moss">conditions</em></h1>
        <p className="mt-4 text-[14px] text-muted">Effective 10 December 2026 · Last updated 10 December 2026</p>
        <div className="mt-9 grid gap-8 text-[15px] leading-[1.85] text-[#625e57]">
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Acceptance</h2><p className="mt-2">By using this website, you agree to these Terms and the <Link className="text-moss underline underline-offset-4" href="/acceptable-use-policy">Acceptable Use Policy</Link>. If you do not agree, do not use the website.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Purpose</h2><p className="mt-2">The website is an educational and community archive focused on Sourashtra language, history, places, traditions, research, and contributions. Its content is informational and historical interpretation may change as evidence becomes available.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Website content</h2><p className="mt-2">Unless a page or asset states otherwise, the website and its original presentation may not be reproduced for commercial or paid use without permission. Readers may share links and quote short excerpts for personal, academic, or community purposes with clear attribution to the website and original author.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Contributions and attribution</h2><p className="mt-2">Contributors retain ownership of their original work and grant the website a non-exclusive, royalty-free right to edit, publish, archive, and display approved contributions with attribution. By submitting work, you confirm that it is yours to share and does not knowingly infringe another person’s rights.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Editorial decisions</h2><p className="mt-2">The editorial team may review, revise, decline, or remove submissions that are misleading, unsafe, poorly sourced, duplicated, disrespectful, or inconsistent with these policies. Publication is not a guarantee that every historical statement will remain unchanged over time.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Third-party services</h2><p className="mt-2">The website may link to external resources or embed third-party forms and tools. Those services are outside our control and are governed by their own terms and privacy practices.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Disclaimer and governing law</h2><p className="mt-2">The website is provided as available, without guarantees of uninterrupted access or historical or genealogical certification. To the extent permitted by applicable law, we are not liable for indirect or consequential losses arising from its use. These terms are governed by the laws of India, subject to applicable mandatory local rules.</p></section>
          <section><h2 className="font-heading text-[23px] font-normal text-ink">Contact</h2><p className="mt-2">For permissions or questions about these terms, use the <Link className="text-moss underline underline-offset-4" href="/#community-feedback">contact section</Link>.</p></section>
        </div>
      </div>
    </article>
  );
}
