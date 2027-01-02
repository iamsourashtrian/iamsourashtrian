import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  Code2,
  Droplets,
  Globe2,
  HeartHandshake,
  Lightbulb,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import ArticleCard from "@/components/article-card";
import { getArticles } from "@/lib/articles";

export default async function HomePage() {
  const articles = await getArticles();
  const feature = articles.find(
    (article) => article.featured && article.listed,
  );
  const previewStories = articles
    .filter((article) => article.listed && !article.featured)
    .slice(0, 3);
  const principlePreview = [...(feature ? [feature] : []), ...previewStories];

  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative grid min-h-[487px] grid-cols-2 bg-[#f7f6f2] max-[600px]:flex max-[600px]:flex-col"
      >
        <div className="z-[1] px-[clamp(28px,7vw,104px)] pt-[82px] pb-[42px] max-[820px]:px-[7vw] max-[600px]:px-[26px] max-[600px]:pt-[53px] max-[600px]:pb-10">
          <div className="flex items-center gap-[9px] text-[11px] tracking-[.12em] text-muted max-[600px]:tracking-[.09em]">
            <span className="h-px w-[19px] bg-clay" />
            THE PEOPLE, PLACES &amp; STORIES OF SOURASHTRA
          </div>
          <h1
            className="mt-6 mb-[17px] font-heading text-[clamp(40px,4.3vw,62px)] font-normal leading-[1.12] tracking-[-.058em] max-[600px]:mt-[19px] max-[600px]:text-[clamp(38px,10vw,49px)]"
            id="hero-title"
          >
            I am sourashtrian
            <span className="mt-3 flex flex-wrap items-center gap-x-[13px] gap-y-[5px] font-sans text-[clamp(15px,1.5vw,19px)] font-medium leading-[1.5] tracking-[.015em] text-moss max-[600px]:mt-[9px] max-[600px]:gap-x-[10px] max-[600px]:text-[clamp(14px,3.8vw,16px)]">
              <span className="after:ml-[13px] after:text-clay after:content-['·'] max-[600px]:after:ml-[10px]">Protect</span>
              <span className="after:ml-[13px] after:text-clay after:content-['·'] max-[600px]:after:ml-[10px]">Develop</span>
              <span>Strengthen</span>
            </span>
            <em className="mt-[7px] block font-normal text-[clamp(25px,2.7vw,37px)] tracking-[-.045em] text-clay max-[600px]:mt-[5px] max-[600px]:text-[clamp(22px,6vw,29px)]">
              our people intelligence.
            </em>
          </h1>
          <p className="max-w-[339px] text-[16px] leading-[1.75] text-[#57534e] max-[600px]:max-w-[330px] max-[600px]:text-[15px]">
            A place for the language we speak, the histories we share, and the
            details that make a community feel like home.
          </p>
          <div className="mt-[30px] flex flex-wrap items-center gap-x-6 gap-y-[14px] max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-2">
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-[15px] bg-ink px-[22px] text-[14px] text-white transition-colors hover:bg-moss"
              href="/stories/why-i-am-sourashtrian-started"
            >
              What sparked this? <ArrowRight size={16} />
            </Link>
            <a className="inline-flex items-center gap-[7px] py-[14px] text-[14px] text-[#625e57]" href="#Discover">
              What brings us together? <ArrowDown size={14} />
            </a>
          </div>
        </div>
        <div
          aria-label="Somnath Temple in Gujarat in the warm light of sunrise"
          className="relative min-h-[487px] overflow-hidden bg-cover bg-center max-[600px]:min-h-[232px]"
          role="img"
          style={{
            backgroundImage:
              'linear-gradient(180deg,rgba(26,35,27,.02) 46%,rgba(22,33,26,.42) 100%),url("/images/somnath-temple-sunrise.jpg")',
          }}
        >
          <div className="absolute right-8 bottom-[30px] flex items-center gap-[11px] text-[13px] leading-[1.7] text-white max-[600px]:right-[19px] max-[600px]:bottom-[18px]">
            <span className="text-[25px] text-[#e9c68a]" aria-hidden="true">✳</span>
            <span>
              <strong>Rooted here.</strong>
              <br />
              Remembering together.
            </span>
          </div>
        </div>
      </section>

      <nav
        aria-label="Community directories and resources"
        className="flex min-h-[46px] flex-wrap items-center justify-center gap-x-[clamp(12px,2vw,28px)] gap-y-2 border-b border-line px-6 py-2 font-sans text-[13px] italic text-[#767269] max-[600px]:min-h-10 max-[600px]:justify-center max-[600px]:gap-x-[14px] max-[600px]:whitespace-normal"
      >
        <Link className="font-sans text-[14px] font-semibold not-italic text-moss transition-colors hover:text-clay hover:underline hover:underline-offset-[3px]" href="/choultries">Choultry directory</Link>
        <span className="text-[10px] not-italic text-clay">✳</span>
        <Link className="font-sans text-[14px] font-semibold not-italic text-moss transition-colors hover:text-clay hover:underline hover:underline-offset-[3px]" href="/sabhas">Global Sabha directory</Link>
        <span className="text-[10px] not-italic text-clay">✳</span>
        <Link className="font-sans text-[14px] font-semibold not-italic text-moss transition-colors hover:text-clay hover:underline hover:underline-offset-[3px]" href="/vocabulary">Sourashtra vocabulary</Link>
        <span className="text-[10px] not-italic text-clay">✳</span>
        <Link className="font-sans text-[14px] font-semibold not-italic text-moss transition-colors hover:text-clay hover:underline hover:underline-offset-[3px]" href="/research">Sourashtra research</Link>
        <span className="text-[10px] not-italic text-clay">✳</span>
        <Link className="font-sans text-[14px] font-semibold not-italic text-moss transition-colors hover:text-clay hover:underline hover:underline-offset-[3px]" href="/books">Sourashtra book library</Link>
        <span className="text-[10px] not-italic text-clay">✳</span>
        <Link className="font-sans text-[14px] font-semibold not-italic text-moss transition-colors hover:text-clay hover:underline hover:underline-offset-[3px]" href="/hall-of-fame">Hall of fame</Link>
      </nav>

      <section
        aria-labelledby="story-title"
        className="grid grid-cols-1 items-start gap-[30px] px-[clamp(35px,8vw,120px)] py-[101px] max-[820px]:gap-[25px] max-[820px]:px-[7vw] max-[600px]:flex max-[600px]:flex-col max-[600px]:gap-[23px] max-[600px]:px-[25px] max-[600px]:py-[61px]"
        id="Discover"
      >
        <div className="flex items-center gap-[9px] pt-[7px] max-[600px]:flex-wrap">
          <span className="font-heading text-[13px] text-clay">01</span>
          <span className="h-px w-[19px] bg-[#c9c4ba]" />
          <span className="text-[11px] tracking-[.12em] text-muted">A NOTE ON BELONGING</span>
        </div>
        <div className="grid min-w-0">
          <article className="grid grid-cols-[minmax(0,3fr)_minmax(180px,.8fr)] items-stretch gap-[clamp(32px,5vw,72px)] max-[600px]:grid-cols-1 max-[600px]:gap-0">
            <div className="min-w-0">
              <h2 className="m-0 font-heading text-[clamp(32px,3.45vw,48px)] font-normal leading-[1.19] tracking-[-.043em] max-[600px]:text-[39px]" id="story-title">
                After Migration
                <br />
                <span className="text-moss italic">we are scattered a lot.</span>
              </h2>
              <p className="mt-[17px] max-w-[720px] text-[16px] leading-[1.75] text-[#57534e]">
                We should unite in a medium, where we can stand for ourselves
                each other. In today&apos;s busy world, we spend most of the
                time in our professional lives and forgotten our community
                spirit, norms, standards to be followed by every sourashtrian.
              </p>
            </div>
            <aside aria-label="Our reason for being" className="my-3 flex items-center border-l border-[#d9d4ca] py-3 pl-[21px] max-[600px]:mt-5 max-[600px]:pl-[17px]">
              <span className="max-w-[200px] text-[14px] font-semibold leading-[1.65] text-moss">OUR REASON FOR BEING</span>
            </aside>
          </article>
          <article aria-labelledby="rejoin-title" className="mt-7 grid grid-cols-[minmax(0,3fr)_minmax(180px,.8fr)] items-stretch gap-[clamp(32px,5vw,72px)] border-t border-line pt-7 max-[600px]:mt-0 max-[600px]:grid-cols-1 max-[600px]:gap-0 max-[600px]:pt-6">
            <div className="min-w-0">
              <h2 className="m-0 font-heading text-[clamp(32px,3.45vw,48px)] font-normal leading-[1.19] tracking-[-.043em] max-[600px]:text-[39px]" id="rejoin-title">
                We must rejoin, rejoice
                <br />
                <span className="text-moss italic">through an unified platform.</span>
              </h2>
              <p className="mt-[17px] max-w-[720px] text-[16px] leading-[1.75] text-[#57534e]">
                By rejoining across digitally, we would know each other, share
                your identities, and personas so we wont act like we are not
                known each other despite being a sourashtrian.
              </p>
              <p className="mt-[17px] max-w-[720px] text-[16px] leading-[1.75] text-[#57534e]">
                We made this space to keep those things close—and make room for
                the next generation of Sourashtra stories to find their way in.
                keep scrolling down to know how!
              </p>
            </div>
            <aside
              aria-label="What we're heading toward"
              className="my-3 flex items-center border-l border-[#d9d4ca] py-3 pl-[21px] max-[600px]:mt-5 max-[600px]:pl-[17px]"
            >
              <span className="max-w-[200px] text-[14px] font-semibold leading-[1.65] text-moss">WHAT WE&apos;RE HEADING TOWARD</span>
            </aside>
          </article>
        </div>
      </section>

      <section
        aria-labelledby="what-we-do-title how-we-do-title"
        className="grid grid-cols-1 items-start gap-0 border-t border-line bg-[#f6f5f1] px-[clamp(35px,8vw,120px)] py-[70px] max-[820px]:px-[7vw] max-[600px]:gap-[18px] max-[600px]:px-[22px] max-[600px]:py-[52px]"
        id="what-we-do"
      >
        <div className="mb-[30px] flex items-center gap-[9px] pt-[7px] max-[600px]:flex-wrap">
          <span className="font-heading text-[13px] text-clay">02</span>
          <span className="h-px w-[19px] bg-[#c9c4ba]" />
          <span className="text-[11px] tracking-[.12em] text-clay">CONTINUING THE DISCOVERY</span>
        </div>
        <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-[clamp(24px,5vw,68px)] max-[600px]:grid-cols-1 max-[600px]:gap-3">
          <h2 className="m-0 font-heading text-[clamp(34px,3.8vw,46px)] font-normal leading-[1.2] tracking-[-.04em] max-[600px]:text-[35px]" id="what-we-do-title">What we do</h2>
          <p className="m-0 max-w-[560px] text-[16px] leading-[1.8] text-[#57534e]">
            We research sourashtra culture, language, people, community norms,
            and history to deepen our understanding of who we are and where we
            come from.
          </p>
        </div>
        <div className="col-start-1 mt-[45px] border-t border-[#dcd8ce] pt-[29px] max-[600px]:mt-7 max-[600px]:pt-[23px]">
          <div className="mb-[19px] flex items-baseline justify-between gap-5 max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-2">
            <span className="text-[11px] tracking-[.12em] text-clay">OUR APPROACH</span>
            <h2 className="m-0 font-heading text-[26px] font-normal" id="how-we-do-title">How we do it</h2>
          </div>
          <div className="grid grid-cols-1">
            <article className="grid min-w-0 grid-cols-[minmax(190px,.8fr)_minmax(0,2fr)] items-start gap-7 border-t border-[#e1ded6] py-[19px] max-[600px]:grid-cols-1">
              <h3 className="m-0 font-heading text-[18px] font-normal leading-[1.35]">Knowledge into actions</h3>
              <p className="mt-[9px] text-[16px] leading-[1.75] text-[#57534e]">
                We gain knowledge about our culture, language, people, norms,
                and history, then share it as articles or feature so anyone with
                questions can explore what our community has learned.
              </p>
              <div className="col-start-2 -mt-[14px] flex flex-wrap gap-[14px] max-[600px]:col-start-1 max-[600px]:mt-0">
                <a className="inline-flex items-center gap-[7px] text-[13px] text-moss hover:text-clay" href="/gotras" target="_blank">
                  Explore 64 gotras and its meaning <ArrowRight aria-hidden="true" size={14} />
                </a>
              </div>
            </article>
            <article className="grid min-w-0 grid-cols-[minmax(190px,.8fr)_minmax(0,2fr)] items-start gap-7 border-t border-[#e1ded6] py-[19px] max-[600px]:grid-cols-1">
              <h3 className="m-0 font-heading text-[18px] font-normal leading-[1.35]">Contribution that supports your growth</h3>
              <p className="mt-[9px] text-[16px] leading-[1.75] text-[#57534e]">
                Your time and effort matter. Record the scope and depth of your
                volunteer contribution on LinkedIn and in your CV. You can also
                contribute to the website through GitHub; technical work can
                showcase your skills and support your career.
              </p>
              <div className="col-start-2 -mt-[14px] flex flex-wrap gap-[14px] max-[600px]:col-start-1 max-[600px]:mt-0">
                <a className="inline-flex items-center gap-[7px] text-[13px] text-moss hover:text-clay" href="#registration-overview">
                  Join us <ArrowRight aria-hidden="true" size={14} />
                </a>
              </div>
            </article>
            <article className="grid min-w-0 grid-cols-[minmax(190px,.8fr)_minmax(0,2fr)] items-start gap-7 border-t border-[#e1ded6] py-[19px] max-[600px]:grid-cols-1">
              <h3 className="m-0 font-heading text-[18px] font-normal leading-[1.35]">Everyone is welcome</h3>
              <p className="mt-[9px] text-[16px] leading-[1.75] text-[#57534e]">
                There are no requirements or criteria. If you&apos;re
                Sourashtrian and interested in deepening your roots, you&apos;re
                welcome—join us! Have an idea? Share it through our contact form
                so we can grow together.
              </p>
              <div className="col-start-2 -mt-[14px] flex flex-wrap gap-[14px] max-[600px]:col-start-1 max-[600px]:mt-0">
                <a className="inline-flex items-center gap-[7px] text-[13px] text-moss hover:text-clay" href="#community-feedback">
                  Share an idea <ArrowRight aria-hidden="true" size={14} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="story-preview-title"
        className="border-t border-line bg-[#f6f5f1] px-[clamp(35px,8vw,120px)] py-[72px] max-[820px]:px-[7vw] max-[600px]:px-[22px] max-[600px]:py-[54px]"
        id="principles"
      >
        <div className="mb-6 flex items-end justify-between gap-5 max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-4">
          <div>
            <div className="mb-[10px] flex items-center gap-[9px] pt-[7px] max-[600px]:flex-wrap">
              <span className="font-heading text-[13px] text-clay">03</span>
              <span className="h-px w-[19px] bg-[#c9c4ba]" />
              <span className="text-[11px] tracking-[.12em] text-muted">KNOWLEDGE FOR OUR COMMUNITY</span>
            </div>
            <h2 className="m-0 font-heading text-[clamp(32px,3.5vw,43px)] font-normal leading-[1.2] tracking-[-.04em] max-[600px]:text-[36px]" id="story-preview-title">
              Our <em>Principles</em>
            </h2>
          </div>
          <Link className="inline-flex items-center gap-2 text-[13px] text-moss" href="/discover">
            Browse all principles <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 items-start gap-x-[19px] gap-y-6 max-[600px]:grid-cols-1">
          {principlePreview.map((article) => (
            <ArticleCard article={article} key={article.slug} />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="contribute-title"
        className="border-t border-line px-[clamp(35px,8vw,120px)] py-[82px] max-[820px]:px-[7vw] max-[600px]:px-[22px] max-[600px]:py-[57px]"
        id="contribute"
      >
        <div className="grid grid-cols-[1fr_2.45fr] items-start gap-10 max-[820px]:grid-cols-[.8fr_2fr] max-[820px]:gap-[25px] max-[600px]:flex max-[600px]:flex-col max-[600px]:gap-5">
          <div className="flex items-center gap-[9px] pt-[7px] max-[600px]:flex-wrap">
            <span className="font-heading text-[13px] text-clay">04</span>
            <span className="h-px w-[19px] bg-[#c9c4ba]" />
            <span className="text-[11px] tracking-[.12em] text-muted">GIVE SOMETHING BACK</span>
          </div>
          <div>
            <h2 className="m-0 max-w-[700px] font-heading text-[clamp(32px,3.45vw,45px)] font-normal leading-[1.2] tracking-[-.043em] max-[600px]:text-[35px]" id="contribute-title">
              A stronger community is something <em>we build together.</em>
            </h2>
            <p className="mt-[13px] max-w-[530px] text-[16px] leading-[1.9] text-[#716d65]">
              Your skills, ideas, and lived experience can help the next person
              find a little more knowledge, connection, or support.
            </p>
          </div>
        </div>
        <div className="mt-[34px] grid grid-cols-[1.05fr_1fr] gap-[21px] max-[600px]:mt-[23px] max-[600px]:grid-cols-1 max-[600px]:gap-[14px]">
          <div className="border border-line bg-white px-[26px] py-2 max-[600px]:px-[17px]">
            <div className="grid grid-cols-[34px_1fr] gap-[13px] py-5 max-[600px]:gap-[10px] max-[600px]:py-[17px]">
              <span className="grid size-8 place-items-center bg-[#f1efe9] text-moss">
                <HeartHandshake aria-hidden="true" size={18} />
              </span>
              <div>
                <h3 className="m-0 font-heading text-[19px] font-normal tracking-[-.02em]">Why to contribute?</h3>
                <p className="mt-1.5 text-[16px] leading-[1.8] text-[#716d65]">
                  Preserve what our families know, make useful knowledge easier
                  to find, and help our people support one another.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-[34px_1fr] gap-[13px] border-t border-line py-5 max-[600px]:gap-[10px] max-[600px]:py-[17px]">
              <span className="grid size-8 place-items-center bg-[#f1efe9] text-moss">
                <MessageCircle aria-hidden="true" size={18} />
              </span>
              <div>
                <h3 className="m-0 font-heading text-[19px] font-normal tracking-[-.02em]">How to contribute?</h3>
                <p className="mt-1.5 text-[16px] leading-[1.8] text-[#716d65]">
                  Bring an idea, story, skill, or project. Join the community
                  and connect with members and admins about how to share it.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-[34px_1fr] gap-[13px] border-t border-line py-5 max-[600px]:gap-[10px] max-[600px]:py-[17px]">
              <span className="grid size-8 place-items-center bg-[#f1efe9] text-moss">
                <Lightbulb aria-hidden="true" size={18} />
              </span>
              <div>
                <h3 className="m-0 font-heading text-[19px] font-normal tracking-[-.02em]">Areas to contribute</h3>
                <p className="mt-1.5 text-[16px] leading-[1.8] text-[#716d65]">
                  Language, family histories, research, community initiatives,
                  digital resources, software tools, and more.
                </p>
                <Link
                  className="mt-[11px] inline-flex items-center gap-[7px] text-[13px] font-semibold text-moss hover:text-clay hover:underline hover:underline-offset-[3px]"
                  href="/non-technical-contributing"
                >
                  Non-technical contribution guide
                  <ArrowRight aria-hidden="true" size={14} />
                </Link>
              </div>
            </div>
          </div>
          <div className="bg-[#f1efe9] px-7 py-[26px] max-[600px]:px-5 max-[600px]:py-[23px]">
            <span className="mb-[10px] block text-[11px] tracking-[.12em] text-clay">GROW WHILE GIVING</span>
            <h3 className="m-0 font-heading text-[22px] font-normal tracking-[-.02em]">Benefits of contributing</h3>
            <p className="mt-2 text-[16px] leading-[1.8] text-[#716d65]">
              As a registered member, you can make the most of what you build
              with our platform:
            </p>
            <ul className="mt-[17px] grid list-none gap-[13px] p-0">
              <li className="grid grid-cols-[19px_1fr] items-start gap-[10px] text-[16px] leading-[1.75] text-[#57534e]">
                <BadgeCheck aria-hidden="true" size={16} />
                Highlight your contributions on your LinkedIn profile and
                résumé.
              </li>
              <li className="grid grid-cols-[19px_1fr] items-start gap-[10px] text-[16px] leading-[1.75] text-[#57534e]">
                <Users aria-hidden="true" size={16} />
                Grow your public visibility and celebrate your Sourashtra
                identity.
              </li>
              <li className="grid grid-cols-[19px_1fr] items-start gap-[10px] text-[16px] leading-[1.75] text-[#57534e]">
                <Sparkles aria-hidden="true" size={16} />
                Unleash your potential and be recognized on our website.
              </li>
              <li className="grid grid-cols-[19px_1fr] items-start gap-[10px] text-[16px] leading-[1.75] text-[#57534e]">
                <Code2 aria-hidden="true" size={16} />
                Share your developed achievements, computer apps/tools on our dedicated page.
              </li>
            </ul>
            <span className="mt-[17px] block font-heading text-[14px] italic text-[#716d65]">And much more to come.</span>
            <div className="mt-[17px] flex flex-wrap items-center gap-[10px] max-[600px]:items-stretch max-[600px]:flex-col">
              <Link
                className="inline-flex min-h-10 items-center justify-center gap-[15px] bg-ink px-[14px] text-[13px] text-white transition-colors hover:bg-moss max-[600px]:w-full max-[600px]:justify-between"
                href="#registration-overview"
              >
                Join the community <ArrowRight size={15} />
              </Link>
              <Link
                className="inline-flex min-h-10 items-center justify-center gap-[15px] border border-[#d6d2c8] bg-transparent px-[14px] text-[13px] text-ink transition-colors hover:border-moss hover:bg-moss hover:text-white max-[600px]:w-full max-[600px]:justify-between"
                href="/member-achievements"
              >
                Member achievements <Award aria-hidden="true" size={15} />
              </Link>
              {/* <Link
                className="inline-flex min-h-10 items-center justify-center gap-[15px] border border-[#d6d2c8] bg-transparent px-[14px] text-[13px] text-ink transition-colors hover:border-moss hover:bg-moss hover:text-white max-[600px]:w-full max-[600px]:justify-between"
                href="/technical-contributing"
              >
                Technical contribution guide <Code2 aria-hidden="true" size={15} />
              </Link> */}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="registration-overview-title"
        className="border-t border-line bg-[#f6f5f1] px-[clamp(35px,10vw,150px)] py-[76px] max-[820px]:px-[7vw] max-[600px]:px-[22px] max-[600px]:py-[52px]"
        id="registration-overview"
      >
        <div className="mx-auto mb-[29px] flex max-w-[1180px] items-end justify-between gap-6 max-[600px]:mb-[21px] max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-3">
          <div className="max-w-[690px]">
            <span className="text-[11px] tracking-[.12em] text-clay">A SIMPLE GUIDE BEFORE YOU START</span>
            <h2 className="mt-2.5 font-heading text-[clamp(30px,3.4vw,43px)] font-normal leading-[1.2] tracking-[-.04em] max-[600px]:text-[32px]" id="registration-overview-title">
              How member registration is organized
            </h2>
            <p className="mt-2.5 text-[16px] leading-[1.85] text-[#716d65]">
              Registration has three categories across 11 pages. You are{" "}
              <strong>not expected to fill out all 11 pages</strong>—complete
              only the sections that apply to you.
            </p>
          </div>
          <span className="flex-none border border-[#dcd8ce] bg-paper px-[13px] py-[10px] text-[11px] tracking-[.1em] text-moss max-[600px]:m-0">3 CATEGORIES · 11 PAGES</span>
        </div>
        <div className="mx-auto mt-5 flex max-w-[1180px] items-center justify-between gap-6 border border-[#dcd8ce] bg-paper px-[26px] py-6 max-[600px]:items-stretch max-[600px]:flex-col max-[600px]:gap-4 max-[600px]:p-5">
          <div className="min-w-0 max-w-[650px] flex-1">
            <span className="text-[11px] tracking-[.12em] text-clay">READY TO CONTINUE?</span>
            <h3 className="mt-[7px] font-heading text-[22px] font-normal">Continue to member registration</h3>
            <p className="mt-2 text-[15px] leading-[1.7] text-[#57534e]">
              Use the guide below to see which sections apply to you, then
              continue to the form when you&apos;re ready.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-[10px] max-[600px]:w-full max-[600px]:flex-col">
            <a
              className="inline-flex min-h-[45px] flex-none items-center justify-center gap-[10px] bg-moss px-[17px] text-[13px] text-white transition-colors hover:bg-ink max-[600px]:w-full"
              href="https://forms.gle/9LLUD6DjWpPnBTrEA"
              rel="noreferrer"
              target="_blank"
            >
              Open the registration form
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a className="inline-flex min-h-[45px] items-center justify-center gap-[9px] border border-[#d6d2c8] px-[15px] text-[13px] text-moss transition-colors hover:border-moss hover:bg-[#f1efe9] max-[600px]:w-full" href="#member-benefits">
              View member benefits
              <ArrowDown aria-hidden="true" size={15} />
            </a>
          </div>
        </div>
        <div className="mx-auto grid max-w-[1180px] grid-cols-[.86fr_1.28fr_.96fr] items-stretch gap-[15px] max-[820px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-[11px]">
          <article className="min-w-0 border border-line bg-paper p-[21px] shadow-[0_5px_17px_rgba(32,29,25,.035)] max-[600px]:p-[18px]">
            <div className="mb-[19px] flex items-center justify-between gap-2 max-[600px]:mb-[13px]">
              <span className="grid size-[31px] place-items-center bg-[#f1efe9] font-heading text-[14px] text-clay">01</span>
              <span className="text-[11px] tracking-[.12em] text-muted">START HERE</span>
            </div>
            <h3 className="m-0 font-heading text-[22px] font-normal leading-[1.25] tracking-[-.025em]">Basic identity</h3>
            <p className="mt-2 text-[15px] leading-[1.8] text-[#716d65]">
              The basic form collects the information needed to identify you as
              a member of the community.
            </p>
            <div className="mt-5 flex items-center gap-2 border-t border-line pt-[13px] text-[14px] leading-[1.6] text-moss">
              <Users aria-hidden="true" size={16} />
              <span>Your starting point for registration.</span>
            </div>
          </article>

          <article className="min-w-0 border border-line bg-paper p-[21px] shadow-[0_5px_17px_rgba(32,29,25,.035)] max-[600px]:p-[18px]">
            <div className="mb-[19px] flex items-center justify-between gap-2 max-[600px]:mb-[13px]">
              <span className="grid size-[31px] place-items-center bg-[#f1efe9] font-heading text-[14px] text-clay">02</span>
              <span className="text-[11px] tracking-[.12em] text-muted">YOUR CHOICE</span>
            </div>
            <h3 className="m-0 font-heading text-[22px] font-normal leading-[1.25] tracking-[-.025em]">Community areas</h3>
            <p className="mt-2 text-[15px] leading-[1.8] text-[#716d65]">
              Groups are organized around four communities. Choose what
              interests you—contribution and participation are not mandatory.
            </p>
            <ul className="mt-[15px] grid list-none grid-cols-2 gap-2 p-0 max-[600px]:gap-[7px]">
              <li className="grid min-h-[84px] grid-cols-[16px_minmax(0,1fr)] items-start content-start gap-[6px] bg-[#f4f2ec] p-[10px] text-[13px] leading-[1.6] text-[#57534e] max-[600px]:min-h-0 max-[600px]:p-[9px]">
                <HeartHandshake aria-hidden="true" size={15} />
                <span>
                  <strong className="mb-[3px] block text-[13px] font-semibold leading-[1.45] text-[#393630]">Services</strong>
                  Service contributions across categories.
                </span>
              </li>
              <li className="grid min-h-[84px] grid-cols-[16px_minmax(0,1fr)] items-start content-start gap-[6px] bg-[#f4f2ec] p-[10px] text-[13px] leading-[1.6] text-[#57534e] max-[600px]:min-h-0 max-[600px]:p-[9px]">
                <MapPin aria-hidden="true" size={15} />
                <span>
                  <strong className="mb-[3px] block text-[13px] font-semibold leading-[1.45] text-[#393630]">Regional</strong>
                  Updates from your hometown.
                </span>
              </li>
              <li className="grid min-h-[84px] grid-cols-[16px_minmax(0,1fr)] items-start content-start gap-[6px] bg-[#f4f2ec] p-[10px] text-[13px] leading-[1.6] text-[#57534e] max-[600px]:min-h-0 max-[600px]:p-[9px]">
                <BriefcaseBusiness aria-hidden="true" size={15} />
                <span>
                  <strong className="mb-[3px] block text-[13px] font-semibold leading-[1.45] text-[#393630]">Entrepreneur</strong>
                  Business, finance, promotion, and real estate.
                </span>
              </li>
              <li className="grid min-h-[84px] grid-cols-[16px_minmax(0,1fr)] items-start content-start gap-[6px] bg-[#f4f2ec] p-[10px] text-[13px] leading-[1.6] text-[#57534e] max-[600px]:min-h-0 max-[600px]:p-[9px]">
                <Lightbulb aria-hidden="true" size={15} />
                <span>
                  <strong className="mb-[3px] block text-[13px] font-semibold leading-[1.45] text-[#393630]">Career &amp; skill development</strong>
                  Build skills and grow your potential.
                </span>
              </li>
            </ul>
          </article>

          <article className="min-w-0 border border-line bg-paper p-[21px] shadow-[0_5px_17px_rgba(32,29,25,.035)] max-[820px]:col-span-full max-[600px]:col-auto max-[600px]:p-[18px]">
            <div className="mb-[19px] flex items-center justify-between gap-2 max-[600px]:mb-[13px]">
              <span className="grid size-[31px] place-items-center bg-[#f1efe9] font-heading text-[14px] text-clay">03</span>
              <span className="text-[11px] tracking-[.12em] text-muted">OPTIONAL</span>
            </div>
            <h3 className="m-0 font-heading text-[22px] font-normal leading-[1.25] tracking-[-.025em]">Additional sections</h3>
            <p className="mt-2 text-[15px] leading-[1.8] text-[#716d65]">Complete these only if they are relevant to you.</p>
            <div className="mt-[15px] grid gap-[10px] max-[820px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-2">
              <div className="grid grid-cols-[19px_minmax(0,1fr)] items-start gap-2 bg-[#f4f2ec] p-3 text-[14px] leading-[1.75] text-[#57534e]">
                <Droplets aria-hidden="true" size={17} />
                <span>
                  <strong className="mb-[3px] block text-[13px] font-semibold leading-[1.45] text-[#393630]">Blood donor</strong>
                  Optionally share your blood donation details and locality to
                  help people nearby.
                </span>
              </div>
              <div className="grid grid-cols-[19px_minmax(0,1fr)] items-start gap-2 bg-[#f4f2ec] p-3 text-[14px] leading-[1.75] text-[#57534e]">
                <Globe2 aria-hidden="true" size={17} />
                <span>
                  <strong className="mb-[3px] block text-[13px] font-semibold leading-[1.45] text-[#393630]">NRI community</strong>
                  A few extra questions help us understand how to support
                  members growing their careers abroad. Thank you for bearing
                  with us.
                </span>
              </div>
            </div>
          </article>
        </div>
        <p className="mx-auto mt-[18px] max-w-[1180px] border-l-2 border-clay bg-[#eeece5] px-[15px] py-3 text-[14px] leading-[1.75] text-[#625e57] max-[600px]:mt-[13px] max-[600px]:px-3 max-[600px]:py-[10px]">
          Optional means optional. Share personal, location, or donation details
          only if you’re comfortable and have reviewed how registration
          organizers will use them.
        </p>
      </section>

      <section
        aria-labelledby="join-title"
        className="grid grid-cols-2 items-center gap-12 bg-moss px-[clamp(35px,8vw,120px)] py-[76px] max-[820px]:gap-7 max-[820px]:px-[7vw] max-[600px]:grid-cols-1 max-[600px]:gap-7 max-[600px]:px-[22px] max-[600px]:py-[57px]"
        id="join-us"
      >
        <div>
          <div className="mb-[15px] flex items-center gap-[9px] pt-[7px]">
            <span className="font-heading text-[13px] text-[#d7c397]">05</span>
            <span className="h-px w-[19px] bg-white/35" />
            <span className="text-[11px] tracking-[.12em] text-[#d7c397]">THERE IS A PLACE FOR YOU HERE</span>
          </div>
          <h2 className="m-0 max-w-[700px] font-heading text-[clamp(34px,3.45vw,46px)] font-normal leading-[1.2] tracking-[-.043em] text-white max-[600px]:text-[35px]" id="join-title">
            The best support starts with             <em className="text-[#d7c397]">showing up for each other.</em>
          </h2>
          <p className="mt-[15px] max-w-[460px] text-[16px] leading-[2] text-[#e2e8e2]">
            Our main intention for this digital forum is to help our people
            resolve challenges through online community support. Have you
            solved a problem that uplifted our community? We’re ready to
            hear it and share your story with the world. Share it with us! 🙂
          </p>
          <a className="mt-[19px] inline-flex items-center gap-2 text-[14px] text-[#f0dfbd] hover:text-white" href="#community-feedback">
            Share feedback or ask for help
            <ArrowRight aria-hidden="true" size={15} />
          </a>
        </div>
        <div aria-labelledby="member-benefits-title" className="scroll-mt-8 bg-paper px-7 pt-[27px] pb-[22px] max-[600px]:px-[19px] max-[600px]:pt-[22px] max-[600px]:pb-[18px]" id="member-benefits">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-[11px] tracking-[.12em] text-clay">A NETWORK THAT GROWS TOGETHER</span>
              <h3 className="mt-[7px] font-heading text-[25px] font-normal max-[600px]:text-[23px]" id="member-benefits-title">Member benefits</h3>
            </div>
            <span className="grid size-[39px] place-items-center rounded-full border border-line text-moss" aria-hidden="true">
              <Users size={20} />
            </span>
          </div>
          <ul className="mt-[17px] grid list-none gap-[14px] p-0">
            <li className="grid grid-cols-[19px_1fr] items-start gap-[10px] text-[14px] leading-[1.75] text-[#625e57]">
              <Users aria-hidden="true" size={18} />
              <span>
                Connect through a registered-member network and recognize yourselves.
              </span>
            </li>
            <li className="grid grid-cols-[19px_1fr] items-start gap-[10px] text-[14px] leading-[1.75] text-[#625e57]">
              <MessageCircle aria-hidden="true" size={18} />
              <span>
                Access the community WhatsApp network to ask for support in an
                emergency. It does not replace emergency services.
              </span>
            </li>
            <li className="grid grid-cols-[19px_1fr] items-start gap-[10px] text-[14px] leading-[1.75] text-[#625e57]">
              <HeartHandshake aria-hidden="true" size={18} />
              <span>
                Meet talented contributors, find collaborators, and get
                community support for your ideas.
              </span>
            </li>
            <li className="grid grid-cols-[19px_1fr] items-start gap-[10px] text-[14px] leading-[1.75] text-[#625e57]">
              <ShieldCheck aria-hidden="true" size={18} />
              <span>
                Celebrate your work and discover more ways to help the
                community thrive.
              </span>
            </li>
          </ul>
          <p className="mt-[17px] border-t border-line pt-3 text-[14px] leading-[1.75] text-muted">
            Membership is coordinated by group-wise admins.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="community-feedback-title"
        className="border-t border-line bg-[#eeece5] px-[clamp(35px,10vw,150px)] py-[78px] max-[820px]:px-[7vw] max-[600px]:px-[22px] max-[600px]:py-[53px]"
        id="community-feedback"
      >
        <div className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,.86fr)_minmax(0,1.14fr)] items-start gap-[clamp(24px,5vw,64px)] max-[600px]:grid-cols-1 max-[600px]:gap-[22px]">
          <div className="pt-[18px] max-[600px]:pt-0">
            <span className="text-[11px] tracking-[.12em] text-clay">YOUR VOICE MATTERS</span>
            <h2 className="mt-3 max-w-[480px] font-heading text-[clamp(32px,3.5vw,46px)] font-normal leading-[1.18] tracking-[-.04em] max-[600px]:text-[35px]" id="community-feedback-title">
              Tell us what would help our community               <em className="text-moss">grow.</em>
            </h2>
            <p className="mt-[13px] max-w-[420px] text-[15px] leading-[1.75] text-[#716d65]">
              Share one topic at a time. Your feedback and ideas can help us
              make this community space more useful and supportive.
            </p>
            <ul aria-label="Choose one topic to share" className="mt-[19px] grid list-none grid-cols-2 gap-2 p-0">
              <li className="border border-[#dfdcd3] bg-paper/75 px-[11px] py-[10px] text-[13px] text-[#4d4942]">Feedback</li>
              <li className="border border-[#dfdcd3] bg-paper/75 px-[11px] py-[10px] text-[13px] text-[#4d4942]">Suggestions</li>
              <li className="border border-[#dfdcd3] bg-paper/75 px-[11px] py-[10px] text-[13px] text-[#4d4942]">Improvements</li>
              <li className="border border-[#dfdcd3] bg-paper/75 px-[11px] py-[10px] text-[13px] text-[#4d4942]">Ideas to share</li>
              <li className="border border-[#dfdcd3] bg-paper/75 px-[11px] py-[10px] text-[13px] text-[#4d4942]">Need financial help</li>
              <li className="border border-[#dfdcd3] bg-paper/75 px-[11px] py-[10px] text-[13px] text-[#4d4942]">Offer financial help</li>
            </ul>
            <p className="border-l-2 border-clay pl-[11px] text-[14px] leading-[1.7] text-[#716d65]">
              Choose the one topic that best describes what you’d like to share
              in the form. Please don’t include passwords, full payment-card
              details, or other sensitive financial information.
            </p>
          </div>
          <div className="min-w-0 border border-[#e1ded6] bg-paper p-[13px] shadow-[0_12px_34px_rgba(32,29,25,.055)] max-[600px]:p-2">
            <p className="mb-[10px] text-[13px] leading-[1.7] text-[#716d65]">
              Google Forms may ask you to sign in, depending on the form’s
              access settings.{" "}
              <a className="ml-1 inline-flex items-center gap-1 text-moss underline underline-offset-2"
                href="https://docs.google.com/forms/d/e/1FAIpQLSeVrn3b-X2ovCZUoII1ZHhH1XKwQUDZ2XJyUKv1tTepgqxUWg/viewform"
                rel="noreferrer"
                target="_blank"
              >
                Open the form in a new tab
                <ArrowRight aria-hidden="true" size={12} />
              </a>
            </p>
            <iframe
                className="block h-[1360px] w-full border-0 bg-paper max-[600px]:h-[1450px]"
              allow="fullscreen"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              src="https://docs.google.com/forms/d/e/1FAIpQLSeVrn3b-X2ovCZUoII1ZHhH1XKwQUDZ2XJyUKv1tTepgqxUWg/viewform?embedded=true"
              title="Community feedback and support form"
            >
              Loading feedback form…
            </iframe>
          </div>
        </div>
      </section>

      <section aria-label="Our invitation" className="flex min-h-[215px] flex-col items-center justify-center bg-[#eae8df] px-5 py-[34px] text-center max-[600px]:min-h-[192px]">
      <span className="text-[24px] text-clay" aria-hidden="true">✳</span>
      <p className="mt-2 mb-0 font-heading text-[26px] tracking-[-.035em] max-[600px]:text-[23px]">Every family holds a piece of the story.</p>
      <span className="mt-[5px] text-[14px] text-[#706c65]">There is always room for another.</span>
      <Link className="mt-4 inline-flex items-center gap-2 text-[13px] text-moss" href="/discover#archive">
          Browse all principles <ArrowRight size={15} />
        </Link>
      </section>
    </>
  );
}
