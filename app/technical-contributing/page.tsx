import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  ExternalLink,
  GitBranch,
  GitFork,
  GitPullRequest,
  Info,
  ShieldCheck,
  Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Technical contributing",
  description:
    "A beginner-friendly guide to contributing code, opening GitHub pull requests, managing branches, and preparing this website for deployment.",
};

const branches = [
  {
    name: "main",
    label: "Production",
    description:
      "The stable version of the website. Only merge reviewed and tested changes here; configure Vercel to deploy this branch to the live site.",
  },
  {
    name: "staging",
    label: "Staging",
    description:
      "The shared pre-production branch for combining reviewed changes and testing them before a production release.",
  },
  {
    name: "feature/*",
    label: "New work",
    description:
      "A short-lived branch for one change, such as feature/language-search. Create it from staging and open a pull request back to staging.",
  },
  {
    name: "release/*",
    label: "Optional release",
    description:
      "A temporary branch for final checks before a release, such as release/1.2.0. Small teams can skip this and merge staging to main when ready.",
  },
];

const tools = [
  {
    icon: GitPullRequest,
    title: "GitHub pull requests and branch rules",
    description:
      "Use pull requests for review. Protect main from direct pushes and force-pushes, require checks to pass, and require an approval when another reviewer is available.",
  },
  {
    icon: Workflow,
    title: "GitHub Actions for checks",
    description:
      "Add a small CI workflow to run npm ci, npm run lint, npx tsc --noEmit, and npm run build on pull requests. These checks are not configured in this repository yet.",
  },
  {
    icon: Code2,
    title: "Vercel for previews and production",
    description:
      "Connect the GitHub repository to Vercel. Set main as the production branch; use pull-request preview deployments to check changes before merging.",
  },
  {
    icon: ShieldCheck,
    title: "Dependabot and secret protection",
    description:
      "Enable dependency alerts and updates, plus secret scanning and push protection if available for the repository. Never commit passwords, API keys, or .env files.",
  },
];

const officialGuides = [
  {
    label: "GitHub: creating a pull request",
    href: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request",
  },
  {
    label: "GitHub: protecting branches",
    href: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches",
  },
  {
    label: "GitHub: Dependabot quickstart",
    href: "https://docs.github.com/en/code-security/getting-started/dependabot-quickstart-guide",
  },
  {
    label: "Vercel: Git deployments",
    href: "https://vercel.com/docs/deployments/git",
  },
];

export default function TechnicalContributingPage() {
  return (
    <article className="pb-20 max-[600px]:pb-[55px]">
      <header className="px-6 pt-[34px] pb-[35px] text-center max-[600px]:px-[22px] max-[600px]:pt-6 max-[600px]:pb-[31px]">
        <Link className="mx-auto mb-[42px] flex w-full max-w-[820px] items-center gap-[9px] text-left text-[13px] tracking-[.1em] text-muted hover:text-moss max-[600px]:mb-[38px] max-[600px]:text-[11px]" href="/#contribute">
          <ArrowLeft aria-hidden="true" size={15} /> BACK TO CONTRIBUTE
        </Link>
        <span className="text-[11px] tracking-[.12em] text-clay">A FRIENDLY GUIDE FOR BUILDERS</span>
        <h1 className="mt-[14px] mb-3 font-heading text-[clamp(42px,6vw,66px)] font-normal leading-[1.13] tracking-[-.05em] max-[600px]:text-[clamp(39px,10vw,54px)]">
          Help build
          <br />
          <em className="text-moss">the community website.</em>
        </h1>
        <p className="mx-auto max-w-[520px] text-[16px] leading-[1.75] text-[#716d65]">
          You do not need to be an expert. Make one useful change, check it
          locally, and ask for review before it reaches the live website.
        </p>
      </header>

      <div className="mx-auto w-[min(100%-48px,900px)] max-[600px]:w-auto max-[600px]:mx-[22px]">
        <aside className="grid grid-cols-[25px_minmax(0,1fr)] gap-[14px] border border-[#ded9cc] bg-[#f1efe9] px-[23px] py-[21px] max-[600px]:grid-cols-[20px_minmax(0,1fr)] max-[600px]:gap-[10px] max-[600px]:px-[15px] max-[600px]:py-[17px]" aria-label="Current setup note">
          <span className="text-moss">
            <Info aria-hidden="true" size={19} />
          </span>
          <div>
            <h2 className="m-0 font-heading text-[19px] font-normal">First, a note about the current setup</h2>
            <p className="mt-[7px] text-[15px] leading-[1.75] text-[#625e57] max-[600px]:text-[14px]">
              The branch plan below is a recommendation, not an active GitHub
              configuration. This repository does not yet include GitHub
              Actions workflows or branch protection rules. Those settings are
              configured after the code is pushed to GitHub.
            </p>
          </div>
        </aside>

        <section
          aria-labelledby="branch-plan-title"
          className="mt-[57px] max-[600px]:mt-[43px]"
        >
          <span className="text-[11px] tracking-[.12em] text-clay">A SIMPLE, SAFE FLOW</span>
          <h2 className="mt-[9px] font-heading text-[clamp(28px,4vw,37px)] font-normal leading-[1.2] tracking-[-.035em]" id="branch-plan-title">A branch for each stage</h2>
          <p className="mt-[10px] max-w-[720px] text-[15px] leading-[1.8] text-[#625e57]">
            Think of a branch as a separate workspace for changes. Keep the
            live site on <code>main</code>, combine work on{" "}
            <code>staging</code>, and make each change on its own short-lived
            branch.
          </p>
          <div className="mt-[22px] flex flex-wrap items-center justify-center gap-[11px] border border-line bg-white px-4 py-[14px] text-[14px] text-moss max-[600px]:justify-start max-[600px]:gap-2 max-[600px]:text-[13px]" aria-label="Branch flow">
            <span>feature/*</span>
            <ArrowRight aria-hidden="true" size={16} />
            <span>staging</span>
            <ArrowRight aria-hidden="true" size={16} />
            <span>release/* (optional)</span>
            <ArrowRight aria-hidden="true" size={16} />
            <span>main</span>
          </div>
          <div className="mt-[14px] grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
            {branches.map(({ name, label, description }) => (
              <article className="min-w-0 border border-line bg-white p-[18px]" key={name}>
                <GitBranch aria-hidden="true" className="text-clay" size={17} />
                <span className="ml-2 text-[11px] uppercase tracking-[.1em] text-muted">{label}</span>
                <h3 className="mt-[9px] font-heading text-[17px] font-normal">
                  <code>{name}</code>
                </h3>
                <p className="mt-[7px] text-[15px] leading-[1.75] text-[#625e57]">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-3 border-l-2 border-moss bg-[#f6f5f1] px-[15px] py-[13px] text-[15px] leading-[1.75] text-[#625e57]">
            <strong>For a small team:</strong> release branches are optional.
            Start with <code>feature/* → staging → main</code>. If this
            repository uses different branch names later, follow the names
            shown in GitHub.
          </div>
          <div className="mt-3 border-l-2 border-clay bg-[#f6f5f1] px-[15px] py-[13px] text-[15px] leading-[1.75] text-[#625e57]">
            <strong>Urgent production fix:</strong> create{" "}
            <code>hotfix/short-description</code> from <code>main</code>, open a
            pull request to <code>main</code>, then merge the fix back into{" "}
            <code>staging</code> so it is not lost in the next release.
          </div>
        </section>

        <section
          aria-labelledby="github-steps-title"
          className="mt-[57px] max-[600px]:mt-[43px]"
        >
          <span className="text-[11px] tracking-[.12em] text-clay">FROM FIRST CHANGE TO REVIEW</span>
          <h2 className="mt-[9px] font-heading text-[clamp(28px,4vw,37px)] font-normal leading-[1.2] tracking-[-.035em]" id="github-steps-title">How to contribute with GitHub</h2>
          <ol className="mt-[22px] grid list-none gap-0 p-0">
            <li className="grid grid-cols-[38px_minmax(0,1fr)] gap-3 border-t border-line py-4 max-[600px]:grid-cols-[27px_minmax(0,1fr)] max-[600px]:gap-2">
              <span className="font-heading text-[15px] text-clay">01</span>
              <div>
                <h3 className="m-0 font-heading text-[18px] font-normal">Get the project</h3>
                <p className="mt-[6px] text-[15px] leading-[1.75] text-[#625e57]">
                  If you have collaborator access, clone the repository. If
                  not, use GitHub&apos;s <strong>Fork</strong> button first,
                  then clone your copy. Ask the maintainer which branch to use
                  as the starting point.
                </p>
              </div>
            </li>
            <li className="grid grid-cols-[38px_minmax(0,1fr)] gap-3 border-t border-line py-4 max-[600px]:grid-cols-[27px_minmax(0,1fr)] max-[600px]:gap-2">
              <span className="font-heading text-[15px] text-clay">02</span>
              <div>
                <h3 className="m-0 font-heading text-[18px] font-normal">Install and run it locally</h3>
                <p className="mt-[6px] text-[15px] leading-[1.75] text-[#625e57]">
                  Install a current Node.js LTS version, then use the
                  repository&apos;s npm lockfile to install the same
                  dependencies as everyone else.
                </p>
              </div>
            </li>
            <li className="grid grid-cols-[38px_minmax(0,1fr)] gap-3 border-t border-line py-4 max-[600px]:grid-cols-[27px_minmax(0,1fr)] max-[600px]:gap-2">
              <span className="font-heading text-[15px] text-clay">03</span>
              <div>
                <h3 className="m-0 font-heading text-[18px] font-normal">Make one focused branch</h3>
                <p className="mt-[6px] text-[15px] leading-[1.75] text-[#625e57]">
                  Start from the agreed base branch (recommended:{" "}
                  <code>staging</code>) and name your branch for the change.
                  Keep the pull request small enough to understand and review.
                </p>
              </div>
            </li>
            <li className="grid grid-cols-[38px_minmax(0,1fr)] gap-3 border-t border-line py-4 max-[600px]:grid-cols-[27px_minmax(0,1fr)] max-[600px]:gap-2">
              <span className="font-heading text-[15px] text-clay">04</span>
              <div>
                <h3 className="m-0 font-heading text-[18px] font-normal">Check, push, and open a pull request</h3>
                <p className="mt-[6px] text-[15px] leading-[1.75] text-[#625e57]">
                  Run the checks below. Push your branch, open a pull request
                  with <code>staging</code> as its base, and describe what you
                  changed and how you tested it. For a fork, choose the
                  project&apos;s <code>staging</code> as the base branch in
                  GitHub.
                </p>
              </div>
            </li>
            <li className="grid grid-cols-[38px_minmax(0,1fr)] gap-3 border-t border-line py-4 max-[600px]:grid-cols-[27px_minmax(0,1fr)] max-[600px]:gap-2">
              <span className="font-heading text-[15px] text-clay">05</span>
              <div>
                <h3 className="m-0 font-heading text-[18px] font-normal">Review before merging</h3>
                <p className="mt-[6px] text-[15px] leading-[1.75] text-[#625e57]">
                  Respond to feedback and wait for required checks. A pull
                  request is a request to review and merge—not a direct
                  publication to the live website.
                </p>
              </div>
            </li>
          </ol>
          <pre className="mt-[17px] overflow-x-auto bg-[#262a27] p-5 text-[14px] leading-[1.8] text-[#f5f3ed] [tab-size:2] max-[600px]:-mx-1 max-[600px]:px-[13px] max-[600px]:py-4 max-[600px]:text-[12px]">
            <code>{`# First-time setup
git clone <repository-url>
cd iamsourashtrian
npm ci
npm run dev

# Before starting a change (for collaborators)
git switch staging
git pull origin staging
git switch -c feature/short-description

# Before opening your pull request
npm run lint
npx tsc --noEmit
npm run build

# Publish your branch to GitHub
git add .
git commit -m "Describe the change"
git push -u origin feature/short-description`}</code>
          </pre>
          <p className="mt-[9px] text-[13px] leading-[1.75] text-muted">
            For a fork, <code>origin</code> is your personal copy. Push the
            feature branch there, then create the pull request against the
            project owner&apos;s <code>staging</code> branch. Do not commit{" "}
            <code>.env</code>, <code>node_modules</code>, or <code>.next</code>.
          </p>
          <p className="mt-[9px] text-[13px] leading-[1.75] text-muted">
            If you are contributing from a fork, use the project as the{" "}
            <code>upstream</code> remote and branch from its latest{" "}
            <code>staging</code>:
          </p>
          <pre className="mt-[17px] overflow-x-auto bg-[#262a27] p-5 text-[14px] leading-[1.8] text-[#f5f3ed] [tab-size:2] max-[600px]:-mx-1 max-[600px]:px-[13px] max-[600px]:py-4 max-[600px]:text-[12px]">
            <code>{`git remote add upstream <original-repository-url>
git fetch upstream
git switch -c feature/short-description upstream/staging
git push -u origin feature/short-description`}</code>
          </pre>
        </section>

        <section
          aria-labelledby="release-title"
          className="mt-[57px] max-[600px]:mt-[43px]"
        >
          <span className="text-[11px] tracking-[.12em] text-clay">HOW CHANGES REACH VISITORS</span>
          <h2 className="mt-[9px] font-heading text-[clamp(28px,4vw,37px)] font-normal leading-[1.2] tracking-[-.035em]" id="release-title">Development, preview, and production</h2>
          <div className="mt-5 grid grid-cols-3 gap-3 max-[820px]:grid-cols-1">
            <article className="border border-line bg-[#f6f5f1] p-[17px]">
              <span className="text-[11px] tracking-[.1em] text-clay">1 · STAGE</span>
              <h3 className="mt-2 font-heading text-[17px] font-normal leading-[1.35]">Merge reviewed work into staging</h3>
              <p className="mt-[7px] text-[15px] leading-[1.75] text-[#625e57]">
                The team combines features here. Use the staging deployment
                or Vercel preview to check changes without affecting the live
                site.
              </p>
            </article>
            <article className="border border-line bg-[#f6f5f1] p-[17px]">
              <span className="text-[11px] tracking-[.1em] text-clay">2 · CHECK</span>
              <h3 className="mt-2 font-heading text-[17px] font-normal leading-[1.35]">Test a release candidate</h3>
              <p className="mt-[7px] text-[15px] leading-[1.75] text-[#625e57]">
                Optionally create a release branch, review the Vercel preview,
                and fix only release-blocking issues. Otherwise, test the
                <code>staging</code> deployment directly. After release, merge
                release fixes back into <code>staging</code>.
              </p>
            </article>
            <article className="border border-line bg-[#f6f5f1] p-[17px]">
              <span className="text-[11px] tracking-[.1em] text-clay">3 · PUBLISH</span>
              <h3 className="mt-2 font-heading text-[17px] font-normal leading-[1.35]">Merge into main</h3>
              <p className="mt-[7px] text-[15px] leading-[1.75] text-[#625e57]">
                Open a pull request from <code>staging</code> (or the release
                branch) to <code>main</code>. After checks and review, merging
                to the configured production branch publishes the live site
                through Vercel.
              </p>
            </article>
          </div>
        </section>

        <section
          aria-labelledby="tools-title"
          className="mt-[57px] max-[600px]:mt-[43px]"
        >
          <span className="text-[11px] tracking-[.12em] text-clay">TOOLS TO ADD AFTER PUSHING TO GITHUB</span>
          <h2 className="mt-[9px] font-heading text-[clamp(28px,4vw,37px)] font-normal leading-[1.2] tracking-[-.035em]" id="tools-title">A practical starter toolkit</h2>
          <p className="mt-[10px] max-w-[720px] text-[15px] leading-[1.8] text-[#625e57]">
            You do not need a large toolchain. Start with review, automated
            checks, and safe deployments; add more only as the team needs them.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
            {tools.map(({ icon: Icon, title, description }) => (
              <article className="min-w-0 border border-line bg-white p-[18px]" key={title}>
                <Icon aria-hidden="true" className="text-clay" size={19} />
                <h3 className="mt-[9px] font-heading text-[17px] font-normal leading-[1.4]">{title}</h3>
                <p className="mt-[7px] text-[15px] leading-[1.75] text-[#625e57]">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-[14px] grid grid-cols-[22px_minmax(0,1fr)] gap-[11px] border border-[#dcd8ce] bg-[#f1efe9] p-4 max-[600px]:grid-cols-[20px_minmax(0,1fr)]">
            <GitFork aria-hidden="true" className="text-moss" size={18} />
            <p className="m-0 text-[15px] leading-[1.8] text-[#625e57]">
              <strong>Good setup order:</strong> push the code to GitHub →
              connect the repository to Vercel → set <code>main</code> as the
              production branch → add pull-request checks → protect{" "}
              <code>main</code> and <code>staging</code> → enable Dependabot and
              secret protection.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="resources-title"
          className="mt-[57px] border-t border-line pt-[26px]"
        >
          <span className="text-[11px] tracking-[.12em] text-clay">LEARN AT YOUR OWN PACE</span>
          <h2 className="mt-[9px] font-heading text-[clamp(28px,4vw,37px)] font-normal leading-[1.2] tracking-[-.035em]" id="resources-title">Official guides</h2>
          <ul className="mt-[15px] grid list-none grid-cols-2 gap-x-[22px] gap-y-[10px] p-0 max-[600px]:grid-cols-1">
            {officialGuides.map(({ label, href }) => (
              <li key={href}>
                <a className="inline-flex items-center gap-2 text-[14px] leading-[1.6] text-moss hover:text-clay" href={href} rel="noreferrer" target="_blank">
                  {label}
                  <ExternalLink aria-hidden="true" size={14} />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <Link className="mt-8 inline-flex items-center gap-2 text-[13px] text-moss hover:text-clay" href="/#contribute">
          Back to ways to contribute <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </article>
  );
}
