import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  HeartHandshake,
  Lightbulb,
  Mail,
  Phone,
  Sparkles,
  UserRound,
} from "lucide-react";
import MemberAchievementsGrid from "@/components/member-achievements-grid";
import { memberAchievements } from "@/data/member-achievements";

export const metadata: Metadata = {
  title: "Member achievements",
  description:
    "Discover and celebrate the projects, skills, and contributions Sourashtra community members share.",
};

const contributionAreas = [
  {
    icon: BookOpen,
    title: "Knowledge & stories",
    description:
      "Research, language resources, family histories, and community writing.",
  },
  {
    icon: Code2,
    title: "Software & digital tools",
    description:
      "Apps, useful tools, and digital projects built to help our community.",
  },
  {
    icon: HeartHandshake,
    title: "Community initiatives",
    description:
      "Projects and acts of service that bring people together and make a difference.",
  },
  {
    icon: Lightbulb,
    title: "Creative & professional work",
    description:
      "Creative work, career milestones, and skills our members are proud to share.",
  },
];

export default function MemberAchievementsPage() {
  return (
    <article className="pb-20 max-[600px]:pb-[55px]">
      <header className="px-6 pt-[34px] pb-[39px] text-center max-[600px]:px-[22px] max-[600px]:pt-6 max-[600px]:pb-[31px]">
        <Link className="mx-auto mb-[42px] flex w-full max-w-[820px] items-center gap-[9px] text-left text-[13px] tracking-[.1em] text-muted hover:text-moss max-[600px]:mb-[38px] max-[600px]:text-[11px]" href="/#contribute">
          <ArrowLeft aria-hidden="true" size={15} /> BACK TO CONTRIBUTE
        </Link>
        <span className="text-[11px] tracking-[.12em] text-clay">COMMUNITY SPOTLIGHT</span>
        <h1 className="my-[14px] font-heading text-[clamp(42px,6vw,66px)] font-normal leading-[1.13] tracking-[-.05em] max-[600px]:text-[clamp(39px,10vw,54px)]">
          Good work deserves
          <br />
          <em className="text-moss">to be seen.</em>
        </h1>
        <p className="mx-auto max-w-[520px] text-[16px] leading-[1.75] text-[#716d65]">
          A place to recognize the ideas, skills, and achievements Sourashtra
          members share with our community.
        </p>
      </header>

      {memberAchievements.length > 0 ? (
        <section aria-label="Published member achievements">
          <MemberAchievementsGrid achievements={memberAchievements} />
        </section>
      ) : (
        <section
          aria-labelledby="achievement-empty-title"
          className="mx-auto grid max-w-[900px] justify-items-center border border-line bg-[#f6f5f1] px-[35px] pt-[49px] pb-[46px] text-center max-[820px]:mx-[7vw] max-[600px]:mx-[22px] max-[600px]:px-5 max-[600px]:py-[35px]"
        >
          <span className="mb-4 grid size-[49px] place-items-center rounded-full border border-[#d7d2c8] text-clay" aria-hidden="true">
            <Sparkles size={22} />
          </span>
          <span className="text-[11px] tracking-[.12em] text-clay">THE FIRST CHAPTER IS YOURS</span>
          <h2 className="mt-[11px] font-heading text-[clamp(25px,3.3vw,34px)] font-normal tracking-[-.035em] max-[600px]:text-[27px]" id="achievement-empty-title">
            Member achievements are coming soon.
          </h2>
          <p className="mt-[10px] max-w-[560px] text-[16px] leading-[1.9] text-[#716d65]">
            There are no member achievements published here yet. With each
            member’s permission, we look forward to celebrating the work and
            contributions our community shares.
          </p>
          <Link className="mt-[19px] inline-flex items-center gap-2 text-[13px] text-moss hover:text-clay" href="/#contribute">
            Find out how to contribute{" "}
            <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </section>
      )}

      <section
        aria-labelledby="achievement-areas-title"
        className="mx-auto mt-[66px] max-w-[900px] px-6 max-[820px]:mx-[7vw] max-[820px]:px-0 max-[600px]:mx-[22px] max-[600px]:mt-[47px]"
      >
        <div className="mb-5">
          <span className="text-[11px] tracking-[.12em] text-muted">WHAT WE’D LOVE TO CELEBRATE</span>
          <h2 className="mt-[10px] font-heading text-[clamp(25px,3.2vw,33px)] font-normal tracking-[-.03em]" id="achievement-areas-title">Every contribution has a story.</h2>
        </div>
        <div className="grid grid-cols-2 gap-[13px] max-[600px]:grid-cols-1 max-[600px]:gap-[10px]">
          {contributionAreas.map(({ icon: Icon, title, description }) => (
            <div className="min-h-[140px] border border-line bg-white px-5 py-[19px] max-[600px]:min-h-0 max-[600px]:p-[17px]" key={title}>
              <Icon aria-hidden="true" className="text-clay" size={19} />
              <h3 className="mt-[9px] font-heading text-[16px] font-normal">{title}</h3>
              <p className="mt-[6px] text-[15px] leading-[1.8] text-[#716d65]">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="achievement-format-title"
        className="mx-auto mt-[60px] max-w-[900px] px-6 max-[820px]:mx-[7vw] max-[820px]:px-0 max-[600px]:mx-[22px] max-[600px]:mt-[46px]"
      >
        <div className="mb-5">
          <span className="text-[11px] tracking-[.12em] text-muted">FOR FUTURE MEMBER FEATURES</span>
          <h2 className="mt-[10px] font-heading text-[clamp(25px,3.2vw,33px)] font-normal tracking-[-.03em]" id="achievement-format-title">Contributor card format</h2>
          <p className="mt-2 max-w-[620px] text-[15px] leading-[1.8] text-[#716d65]">
            Add one entry to{" "}
            <code>data/member-achievements.ts</code> for each contributor.
            Images and contributor names are optional; entries without an image
            receive a project-style gradient mark.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-[15px] max-[820px]:grid-cols-2 max-[600px]:grid-cols-1">
          <article className="mt-[19px] grid grid-cols-[64px_minmax(0,1fr)] items-start gap-[10px] overflow-hidden rounded-xl border border-[rgba(232,230,224,.9)] bg-[#f6f5f1] p-[17px] text-left text-ink shadow-[0_8px_24px_rgba(32,29,25,.055)] max-[600px]:mt-[15px] max-[600px]:grid-cols-[58px_minmax(0,1fr)] max-[600px]:gap-[10px] max-[600px]:p-[13px]">
            <div
              aria-label="Placeholder for contributor display picture"
              className="flex aspect-square w-16 flex-col items-center justify-center gap-2 overflow-hidden bg-[#eae8df] text-[11px] tracking-[.12em] text-muted max-[600px]:w-[58px]"
              role="img"
            >
              <UserRound aria-hidden="true" size={24} />
              <span>PHOTO</span>
            </div>
            <div className="min-w-0">
              <span className="text-[11px] tracking-[.12em] text-clay">CONTRIBUTOR NAME</span>
              <h3 className="mt-[5px] font-heading text-[17px] font-normal leading-[1.3]">[Contributor name]</h3>
              <h4 className="mt-2 font-heading text-[14px] font-normal leading-[1.4]">[Achievement name]</h4>
              <p className="mt-[5px] text-[14px] leading-[1.7] text-[#716d65]">[Achievement description.]</p>
              <div className="mt-[9px] grid gap-[5px]">
                <span className="inline-flex min-w-0 items-start gap-[5px] break-all text-[13px] leading-[1.5] text-[#393630]">
                  <Mail aria-hidden="true" size={13} />
                  [Contact email]
                </span>
                <span className="inline-flex min-w-0 items-start gap-[5px] break-all text-[13px] leading-[1.5] text-[#393630]">
                  <Phone aria-hidden="true" size={13} />
                  [Contact number]
                </span>
                <span className="inline-flex min-w-0 items-start gap-[5px] break-all text-[13px] leading-[1.5] text-[#393630]">
                  <ArrowRight aria-hidden="true" size={13} />
                  [Achievement URL]
                </span>
              </div>
            </div>
          </article>
        </div>
        <p className="mt-[10px] text-[14px] leading-[1.7] text-muted">
          Only add and publish a member’s photo or contact details with their
          explicit permission. Leave optional contact fields empty if they
          prefer not to share them.
        </p>
      </section>

      <aside className="mx-auto mt-12 flex max-w-[900px] items-center justify-between gap-[18px] bg-[#eae8df] px-[30px] py-[27px] max-[820px]:mx-[7vw] max-[600px]:mx-[22px] max-[600px]:mt-[34px] max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-2 max-[600px]:px-[19px] max-[600px]:py-[22px]">
        <span className="text-[11px] tracking-[.12em] text-clay">BUILD THE SPOTLIGHT TOGETHER</span>
        <p className="m-0 font-heading text-[17px]">Have a project or achievement you’d like us to feature?</p>
        <Link className="inline-flex shrink-0 items-center gap-2 text-[13px] text-moss hover:text-clay" href="/#join-us">
          Join the community <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </aside>
    </article>
  );
}
