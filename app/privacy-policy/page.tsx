import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How this website collects, uses, protects, and manages personal data.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="px-[clamp(24px,10vw,150px)] pt-[58px] pb-[90px] max-[600px]:px-[22px] max-[600px]:pt-[42px] max-[600px]:pb-[58px]">
      <div className="mx-auto max-w-[820px]">
        <span className="text-[11px] tracking-[.12em] text-clay">POLICY</span>
        <h1 className="mt-3 font-heading text-[clamp(40px,6vw,58px)] font-normal leading-[1.12] tracking-[-.05em]">Privacy <em className="text-moss">policy</em></h1>
        <p className="mt-4 text-[14px] text-muted">Effective 10 December 2026 · Last updated 10 December 2026</p>

        <div className="mt-8 border-y border-line py-5 text-[15px] leading-[1.8] text-[#625e57]">
          We collect and process information only where it is necessary to operate this community archive, respond to requests, and protect the website. We do not sell personal information or use it for advertising profiles.
        </div>

        <div className="mt-9 grid gap-8 text-[15px] leading-[1.85] text-[#625e57]">
          <section>
            <h2 className="font-heading text-[23px] font-normal text-ink">Information we collect</h2>
            <p className="mt-2">We may collect information you voluntarily provide through a form or direct communication, including your name, email address, location, community interests, contributions, and the contents of your message. We may also collect limited technical information such as browser type, requested page, referral source, and request time for security and aggregate usage reporting.</p>
          </section>
          <section>
            <h2 className="font-heading text-[23px] font-normal text-ink">How we use information</h2>
            <p className="mt-2">Information is used to answer enquiries, review and publish submissions, maintain community records with consent, improve the website, prevent abuse, and meet legal obligations. Published contributor information is limited to what is necessary for attribution and should be approved before publication.</p>
          </section>
          <section>
            <h2 className="font-heading text-[23px] font-normal text-ink">Services and hosting</h2>
            <p className="mt-2">The website may use Vercel or another hosting provider to deliver pages and maintain security logs. Forms, analytics, and embedded services may be operated by third parties. Those providers process data according to their own terms and privacy practices; links or embedded services should only be submitted to where you are comfortable sharing the requested information.</p>
          </section>
          <section>
            <h2 className="font-heading text-[23px] font-normal text-ink">Consent and your choices</h2>
            <p className="mt-2">Where consent is required, you may choose not to provide optional information or withdraw consent by contacting us. You may request access, correction, deletion, or anonymization of personal information that we control. We may retain a limited record where required for legal, security, audit, or unresolved grievance purposes.</p>
          </section>
          <section>
            <h2 className="font-heading text-[23px] font-normal text-ink">Security and children</h2>
            <p className="mt-2">We use reasonable technical and organizational safeguards, but no online system is completely secure. The website is designed for general educational use. Personal information about a person under 18 should not be submitted without the consent of a parent or lawful guardian.</p>
          </section>
          <section>
            <h2 className="font-heading text-[23px] font-normal text-ink">Questions or privacy requests</h2>
            <p className="mt-2">Use the <Link className="text-moss underline underline-offset-4" href="/#community-feedback">contact section</Link> to raise an access, correction, deletion, or grievance request. Include enough detail for us to locate the relevant record, and do not send passwords or sensitive identity documents.</p>
          </section>
          <section>
            <h2 className="font-heading text-[23px] font-normal text-ink">Policy changes</h2>
            <p className="mt-2">We may update this policy when the website or applicable law changes. Material changes will be identified by a revised effective date on this page.</p>
          </section>
        </div>
      </div>
    </article>
  );
}
