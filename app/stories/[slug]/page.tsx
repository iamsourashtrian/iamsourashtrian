import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import remarkGfm from "remark-gfm";
import { getMDXComponents } from "@/components/mdx-components";
import { getArticle, getArticles } from "@/lib/articles";

type StoryPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      images: [article.cover],
      type: "article",
    },
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <article>
      <header className="px-6 pt-[34px] pb-10 max-[600px]:px-[22px] max-[600px]:pt-6 max-[600px]:pb-[30px]">
        <Link className="mx-auto mb-[42px] flex w-full max-w-[820px] items-center gap-[9px] text-[13px] tracking-[.1em] text-muted hover:text-moss max-[600px]:mb-[38px] max-[600px]:text-[11px]" href="/discover#archive">
          <ArrowLeft size={15} /> BACK TO OUR PRINCIPLES
        </Link>
        <div className="mx-auto max-w-[700px] text-center">
          <span className="text-[11px] tracking-[.12em] text-clay">{article.eyebrow}</span>
          <h1 className="my-[14px] font-heading text-[clamp(42px,6vw,68px)] font-normal leading-[1.12] tracking-[-.055em] max-[600px]:text-[clamp(41px,11vw,59px)]">{article.title}</h1>
          <p className="mx-auto max-w-[580px] text-[16px] leading-[1.9] text-[#716d65] max-[600px]:text-[15px]">{article.description}</p>
          <div className="mt-[18px] flex justify-center gap-[10px] text-[14px] text-[#817c74] max-[600px]:flex-wrap">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.date}>
              {new Date(`${article.date}T12:00:00`).toLocaleDateString(
                "en",
                { month: "long", day: "numeric", year: "numeric" },
              )}
            </time>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </header>
      <div
        aria-hidden="true"
        className="min-h-[clamp(225px,39vw,490px)] bg-[#e7e2d7] bg-cover bg-center"
        style={{ backgroundImage: `url("${article.cover}")` }}
      />
      <div className="px-6 pt-16 pb-[82px] max-[600px]:px-[22px] max-[600px]:pt-[43px] max-[600px]:pb-[58px]">
        <div className="prose prose-stone prose-lg prose-headings:font-heading mx-auto w-full max-w-[690px] font-sans text-[18px] leading-[1.88] max-[600px]:text-[16px] max-[600px]:leading-[1.85]">
          <MDXRemote
            components={getMDXComponents()}
            source={article.body}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>
        <aside className="mx-auto mt-16 grid justify-items-center text-center">
          <span className="text-[20px] text-clay">✳</span>
          <p className="my-[9px] font-heading text-[19px] italic">A piece of a much larger story.</p>
          <Link className="mt-1.5 inline-flex items-center gap-[7px] text-[13px] text-moss" href="/discover#archive">
            Explore more principles <ArrowUpRight size={15} />
          </Link>
        </aside>
      </div>
    </article>
  );
}
