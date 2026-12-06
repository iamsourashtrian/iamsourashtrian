import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Mic,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Share your knowledge",
  description:
    "A simple, non-technical guide to sharing stories, language, traditions, history, and community knowledge.",
};

const contributionFormEmbedUrl =
  process.env.NEXT_PUBLIC_CONTRIBUTION_FORM_EMBED_URL ?? "";

const steps = [
  {
    icon: FileText,
    title: "Choose what you want to share",
    description:
      "You can send a story, a word or phrase, a tradition, a history, a correction, a directory update, or an idea for the community.",
  },
  {
    icon: Mic,
    title: "Write it in your own words",
    description:
      "You do not need special writing skills. Keep it simple. On most phones, you can tap the microphone on the keyboard and speak instead of typing.",
  },
  {
    icon: CheckCircle2,
    title: "Send it for the team to review",
    description:
      "The team will read your contribution and may contact you with a question. Nothing is published automatically.",
  },
];

export default function NonTechnicalContributingPage() {
  return (
    <article className="pb-[84px] max-[600px]:pb-[55px]">
      <header className="px-6 pt-[38px] pb-[49px] text-center max-[600px]:px-[22px] max-[600px]:pt-6 max-[600px]:pb-[34px]">
        <Link className="mx-auto mb-[42px] flex w-full max-w-[820px] items-center gap-[9px] text-left text-[13px] tracking-[.1em] text-muted hover:text-moss max-[600px]:mb-[38px] max-[600px]:text-[11px]" href="/#contribute">
          <ArrowLeft aria-hidden="true" size={15} /> BACK TO CONTRIBUTE
        </Link>
        <span className="text-[11px] tracking-[.12em] text-clay">YOUR EXPERIENCE MATTERS</span>
        <h1 className="mt-[15px] mb-3 font-heading text-[clamp(42px,6vw,66px)] font-normal leading-[1.13] tracking-[-.05em] max-[600px]:text-[clamp(39px,10vw,54px)]">
          Share what you know,
          <br />
          <em>in your own way.</em>
        </h1>
        <p className="mx-auto max-w-[620px] text-base leading-[1.8] text-[#625e57] max-[600px]:text-[14px]">
          You do not need to use GitHub or know how to build a website. Your
          memories, words, and knowledge are valuable just as you share them.
        </p>
      </header>

      <section aria-labelledby="nontechnical-steps-title" className="mx-auto max-w-[1080px] px-6 max-[600px]:px-[22px]">
        <div className="mb-[23px]">
          <span className="text-[11px] tracking-[.12em] text-clay">A SIMPLE THREE-STEP GUIDE</span>
          <h2 className="mt-[9px] max-w-[730px] font-heading text-[clamp(29px,4vw,39px)] font-normal leading-[1.2] tracking-[-.035em]" id="nontechnical-steps-title">How to share a contribution</h2>
        </div>
        <div className="grid grid-cols-3 gap-[14px] max-[820px]:grid-cols-2 max-[600px]:grid-cols-1">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <article className="relative min-h-[235px] border border-line bg-gradient-to-br from-white to-[#f5f3ed] p-[25px] max-[600px]:min-h-0 max-[600px]:p-[21px]" key={title}>
              <span className="absolute top-[17px] right-[19px] font-heading text-[22px] text-[#c9c4ba]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Icon aria-hidden="true" className="text-moss" size={22} />
              <h3 className="mt-[18px] max-w-[240px] font-heading text-[21px] font-normal leading-[1.35]">{title}</h3>
              <p className="mt-[9px] text-[14px] leading-[1.8] text-[#57534e]">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="nontechnical-form-title" className="mx-auto mt-[62px] max-w-[1080px] px-6 max-[600px]:mt-[43px] max-[600px]:px-[22px]">
        <div className="mb-[23px]">
          <span className="text-[11px] tracking-[.12em] text-clay">SUBMIT YOUR CONTRIBUTION</span>
          <h2 className="mt-[9px] max-w-[730px] font-heading text-[clamp(29px,4vw,39px)] font-normal leading-[1.2] tracking-[-.035em]" id="nontechnical-form-title">Tell us what you would like to share.</h2>
          <p className="mt-[10px] max-w-[700px] text-[15px] leading-[1.8] text-[#625e57]">
            The form accepts stories, language, traditions, history, community
            knowledge and corrections, directory updates, and community
            initiative ideas.
          </p>
          <p className="mt-[10px] max-w-[700px] text-[15px] leading-[1.8] text-[#625e57]">
            It will ask what you are sharing and how the team can contact you if
            clarification is needed. You can describe your contribution in your
            own words.
          </p>
        </div>

        <aside className="my-5 grid grid-cols-[24px_minmax(0,1fr)] items-start gap-3 border border-[#dfe5df] bg-[#f1f5f1] px-[19px] py-[17px] max-[600px]:grid-cols-[21px_minmax(0,1fr)] max-[600px]:gap-[9px] max-[600px]:p-[14px]">
          <ShieldCheck aria-hidden="true" size={20} />
          <p className="m-0 text-[14px] leading-[1.75] text-[#454941]">
            Your response is for the community team to review; nothing is
            published automatically. Please do not include private information
            about someone else unless they have agreed.
          </p>
        </aside>

        {contributionFormEmbedUrl ? (
          <div className="border border-line bg-white p-[14px] shadow-[0_10px_30px_rgba(32,29,25,.05)] max-[600px]:p-2">
            <iframe
              className="block min-h-[950px] w-full border-0 bg-white max-[820px]:min-h-[1000px] max-[600px]:min-h-[1100px]"
              loading="lazy"
              src={contributionFormEmbedUrl}
              title="Non-technical community contribution form"
            />
            <p className="mt-3 mb-0 text-[14px] text-[#625e57]">
              If the form does not display,{" "}
              <a
                className="text-moss underline underline-offset-[3px]"
                href={contributionFormEmbedUrl.replace("?embedded=true", "")}
                rel="noreferrer"
                target="_blank"
              >
                open it in a new tab
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="border border-line bg-[#f6f5f1] p-[31px] max-[600px]:px-[18px] max-[600px]:py-[22px]" role="status">
            <span className="text-[11px] tracking-[.12em] text-clay">ONLINE FORM COMING SOON</span>
            <h3 className="mt-[10px] font-heading text-[24px] font-normal max-[600px]:text-[21px]">We are preparing an easy way to send your contribution.</h3>
            <p className="mt-[9px] max-w-[680px] text-[14px] leading-[1.8] text-[#625e57]">
              In the meantime, you can share your idea through our contact
              form. Choose “Ideas to share” and tell us what you would like to
              contribute.
            </p>
            <Link className="mt-[18px] inline-flex min-h-[46px] items-center justify-center gap-[15px] bg-ink px-[18px] text-[14px] text-white hover:bg-moss" href="/#community-feedback">
              Go to the contact form <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
        )}

        <p className="mt-[14px] text-[13px] leading-[1.7] text-muted">
          The form may allow an optional photo or document. Google may ask you
          to sign in to upload a file. You can still submit your contribution
          without an upload.
        </p>
      </section>
    </article>
  );
}
