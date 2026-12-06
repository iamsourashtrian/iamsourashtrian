# Contributing to I am Sourashtrian

Thank you for helping preserve, develop, and strengthen the I am Sourashtrian
community website. Contributions may include website features, bug fixes,
articles, gotra information, research, accessibility, documentation, and
community resources.

Before publishing a community or lineage detail, verify it against a reliable
source and respect personal or family privacy. Do not publish a person's
private image or contact information without explicit permission.

## Before you start

Requirements:

- Node.js 20 LTS or a newer supported LTS release
- pnpm
- Git
- A GitHub account

Install and run the project:

```bash
git clone https://github.com/iamsourashtrian/iamsourashtrian.git
cd iamsourashtrian
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`.

## Branch structure

Use one short-lived branch for one focused change.

| Branch | Purpose |
| --- | --- |
| `main` | Stable production code configured for live deployment |
| `staging` | Shared pre-production branch for integrating and testing reviewed changes |
| `feature/<short-description>` | New functionality or a new page |
| `content/<article-or-topic>` | An article, story, or community-content update |
| `update/<short-description>` | Small copy, link, footer, or non-feature change |
| `fix/<short-description>` | A reproducible bug or broken behavior |
| `hotfix/<short-description>` | An urgent fix for the currently deployed website |
| `docs/<short-description>` | Documentation or contributor-guide updates |
| `release/<version>` | Optional final release checks |

Use lowercase letters, hyphens, and a specific description:

```text
feature/gotra-search
content/threads-across-the-deccan
update/footer-registration-link
fix/mobile-navigation
hotfix/broken-member-registration
docs/github-branch-guide
release/1.1.0
```

Do not create separate personal branches such as `updates`, `my-work`, or
`changes-for-all`. Do not mix unrelated fixes or content updates into the same
feature branch. One pull request should make it easy to review exactly what
changed.

Use `staging` as the shared integration and pre-production branch, and `main`
for stable production code. Before starting, check the branch names and
protection rules shown on GitHub. If a branch is not available in a fork, ask
the maintainer which base branch to use.

## Standard contribution workflow

### 1. Start with the latest staging branch

For a collaborator:

```bash
git switch staging
git pull origin staging
git switch -c feature/short-description
```

For a fork:

```bash
git remote add upstream https://github.com/iamsourashtrian/iamsourashtrian.git
git fetch upstream
git switch -c feature/short-description upstream/staging
git push -u origin feature/short-description
```

Replace `feature/short-description` with the appropriate content or fix prefix.

### 2. Make a focused change

Keep the change limited to the files needed for the branch. For example:

- Article update: edit only the relevant MDX file and its required image.
- Member achievement: update `data/member-achievements.ts` and add an approved
  image only if needed.
- Gotra or community data: update the relevant data source and explain the
  source used.
- Website bug: fix the cause and add or run the smallest relevant test/check.

Do not commit generated folders or local secrets:

```text
.env
.env.*
.next/
node_modules/
```

An `.env.example` file may be committed when real values are removed.

### 3. Check the change locally

Run all applicable checks:

```bash
pnpm lint
npx tsc --noEmit
pnpm build
pnpm dev
```

For a visual or navigation change, open `http://localhost:3000` and test both
desktop and mobile layouts. Confirm that links, buttons, forms, and any article
filters work.

### 4. Commit with a useful message

```bash
git add <changed-files>
git commit -m "Add gotra search filter"
git push -u origin feature/gotra-search
```

Good commit messages describe the result, for example:

```text
Fix mobile header navigation
Update threads article cover image
Add gotra detail routes
Improve registration link visibility
```

Avoid commit messages such as `changes`, `update`, `final-final`, or `test`.

### 5. Open a pull request

Open a pull request against `staging`. Include:

- What changed
- Why it changed
- How to test it
- Screenshots for visual changes
- Any source or permission needed for content changes

For a fork, open the pull request from `origin` (your fork) to the project
repository's `staging` branch.

Do not merge a pull request until required checks pass and an authorized
reviewer has approved it, if review rules are enabled.

## Article contributions

Add or update a story in `content/articles/`. The filename becomes the article
slug.

```yaml
---
title: "Article title"
description: "A short summary."
category: "History & place"
date: "2026-11-22"
readTime: "5 min read"
eyebrow: "A section label"
cover: "/images/example.jpg"
featured: false
listed: true
---
```

Use:

```text
content/<article-slug>
```

For example:

```text
content/threads-across-the-deccan
```

Keep quotations, facts, and historical claims traceable to sources. Use
`ReferenceNote` for source notes when the article needs them.

## Member achievement contributions

Add one entry to `data/member-achievements.ts`, following the existing
template.

Place approved display pictures under `public/images/contributors/` and set
`image` to the public path. Leave `contactEmail`, `contactPhone`, and `url`
empty if the contributor does not want them published.

Use:

```text
content/member-achievement-name
```

or:

```text
update/member-achievement-directory
```

Only publish a person's image or contact details with explicit permission.

## Gotra contributions

Gotra names and lineage details should follow a verified community source.
The gotra name directory is maintained in `data/gotras.ts`.

Use:

```text
content/gotra-source-update
update/gotra-name-correction
feature/gotra-meaning-fields
```

Do not add an essential meaning, deity, sacred tree, vahana, animal, bird, star,
or ritual claim unless the source and spelling have been checked and reviewed.

## Choultry and Sabha directories

Approved choultry listings are maintained in `data/choultries.ts`. Include the
choultry name, address, PIN code, and landmark, and check the location details
before opening a pull request.

Sabha listings are maintained in `data/sabhas.ts` and grouped by country,
state/region, and city. Prefer the Sabha's general contact number and email.
Only set `keyPerson.publicContactApproved` to `true` when the named person has
explicitly agreed to have their contact details published. Do not add private
contact information to a pull request without that permission.

Use focused branches such as:

```text
content/choultry-directory-update
content/sabha-directory-update
```

## Non-technical contributions

The non-technical contribution page is intended for community members who do
not want to use GitHub. Submissions through the linked Google Form are private
to the maintainers and must be reviewed before anything is added to the site.
Never publish a person's name, contact details, story, or uploaded material
without permission. Google Forms file uploads may require the submitter to sign
in to a Google account.

The form should ask for the contributor's name, preferred contact method,
contribution type, a short title, details in their own words, and any source or
context that may help review. Include a clear choice about whether the team may
contact them and whether their name or contact details may be shown if the
contribution is published. Link form responses to a private Google Sheet and
do not enable public response summaries.

Set `NEXT_PUBLIC_CONTRIBUTION_FORM_EMBED_URL` to the Google Form responder URL
with `?embedded=true` in local `.env.local` and in Vercel's project environment
variables. This is a public form URL, not a secret. Never use the private
response Sheet URL here. If no URL is configured, the page displays the
existing contact-form fallback.

## Dependency and tooling updates

Use a dedicated branch:

```text
deps/update-nextjs
tooling/add-github-actions
```

Keep dependency changes separate from content or feature work. Describe the
upgrade and test `pnpm install --frozen-lockfile`, lint, TypeScript, and the production build.

## Hotfixes

Branch urgent production fixes from `main`:

```bash
git switch main
git pull origin main
git switch -c hotfix/short-description
```

Open a pull request to `main`, test it, merge it, then merge or open a follow-up
pull request to bring the fix into `staging`.

## Pulls, merges, and releases

Recommended flow:

```text
feature/* ───────┐
content/* ───────┤
fix/* ───────────┼──> staging ──> main
docs/* ──────────┘
```

- Merge focused branches into `staging` only after review and checks.
- Test the staging deployment before merging `staging` into `main` for a
  production release.
- Create `release/*` branches only when the team needs a separate release
  stabilization period.
- Do not force-push `main`, `staging`, or a branch belonging to another
  contributor.

## GitHub and Vercel setup

Recommended repository settings:

- Protect `main` from direct pushes and force-pushes.
- Protect `staging` from force-pushes and require pull-request checks where
  available.
- Require pull-request review or checks where the team has enough reviewers.
- Add GitHub Actions to run lint, TypeScript, and production-build checks.
- Connect Vercel to the repository.
- Set `main` as the Vercel production branch.
- Use preview deployments to test pull requests.
- Enable Dependabot alerts and dependency updates.
- Enable secret scanning and push protection where available.

Never commit passwords, API keys, personal access tokens, private form
credentials, or production secrets.

## Need help?

Open an issue or ask the maintainer before changing a shared branch or existing
data format. For code and website questions, include:

- the page or route
- the branch name
- the browser and device
- screenshots or console messages
- steps to reproduce the problem
