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
    <article className="nontechnical-page">
      <header className="nontechnical-header">
        <Link className="back-link" href="/#contribute">
          <ArrowLeft aria-hidden="true" size={15} /> BACK TO CONTRIBUTE
        </Link>
        <span className="feature-eyebrow">YOUR EXPERIENCE MATTERS</span>
        <h1>
          Share what you know,
          <br />
          <em>in your own way.</em>
        </h1>
        <p>
          You do not need to use GitHub or know how to build a website. Your
          memories, words, and knowledge are valuable just as you share them.
        </p>
      </header>

      <section aria-labelledby="nontechnical-steps-title" className="nontechnical-steps">
        <div className="nontechnical-section-heading">
          <span className="section-eyebrow">A SIMPLE THREE-STEP GUIDE</span>
          <h2 id="nontechnical-steps-title">How to share a contribution</h2>
        </div>
        <div className="nontechnical-step-grid">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <article className="nontechnical-step" key={title}>
              <span className="nontechnical-step-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Icon aria-hidden="true" className="nontechnical-step-icon" size={22} />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="nontechnical-form-title" className="nontechnical-form-section">
        <div className="nontechnical-section-heading">
          <span className="section-eyebrow">SUBMIT YOUR CONTRIBUTION</span>
          <h2 id="nontechnical-form-title">Tell us what you would like to share.</h2>
          <p>
            The form accepts stories, language, traditions, history, community
            knowledge and corrections, directory updates, and community
            initiative ideas.
          </p>
          <p>
            It will ask what you are sharing and how the team can contact you if
            clarification is needed. You can describe your contribution in your
            own words.
          </p>
        </div>

        <aside className="nontechnical-privacy-note">
          <ShieldCheck aria-hidden="true" size={20} />
          <p>
            Your response is for the community team to review; nothing is
            published automatically. Please do not include private information
            about someone else unless they have agreed.
          </p>
        </aside>

        {contributionFormEmbedUrl ? (
          <div className="nontechnical-form-frame">
            <iframe
              loading="lazy"
              src={contributionFormEmbedUrl}
              title="Non-technical community contribution form"
            />
            <p>
              If the form does not display,{" "}
              <a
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
          <div className="nontechnical-form-placeholder" role="status">
            <span className="section-eyebrow">ONLINE FORM COMING SOON</span>
            <h3>We are preparing an easy way to send your contribution.</h3>
            <p>
              In the meantime, you can share your idea through our contact
              form. Choose “Ideas to share” and tell us what you would like to
              contribute.
            </p>
            <Link className="button button-dark" href="/#community-feedback">
              Go to the contact form <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
        )}

        <p className="nontechnical-upload-note">
          The form may allow an optional photo or document. Google may ask you
          to sign in to upload a file. You can still submit your contribution
          without an upload.
        </p>
      </section>
    </article>
  );
}
