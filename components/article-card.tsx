import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ArticleSummary } from "@/lib/articles";

export default function ArticleCard({
  article,
  featured = false,
}: {
  article: ArticleSummary;
  featured?: boolean;
}) {
  return (
    <Link
      className="group flex min-w-0 flex-col bg-paper transition duration-200 hover:-translate-y-[3px] hover:shadow-[0_11px_26px_rgba(32,29,25,.07)]"
      href={`/stories/${article.slug}`}
    >
      <span
        aria-hidden="true"
        className={`relative block min-h-[166px] bg-cover bg-center ${featured ? "min-h-[227px]" : ""}`}
        style={{ backgroundImage: `url("${article.cover}")` }}
      >
        <span className="absolute top-[10px] right-[10px] grid size-[30px] place-items-center bg-paper/95 text-moss" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </span>
      <span className="flex flex-col items-start p-[15px_16px_16px]">
        <span className="flex gap-2 text-[11px] tracking-[.07em] text-muted">
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </span>
        <span className="mt-[9px] font-heading text-[19px] leading-[1.35] tracking-[-.025em]">{article.title}</span>
        <span className="mt-1.5 text-[15px] leading-[1.75] text-[#57534e]">{article.description}</span>
        <span className="mt-[13px] inline-flex items-center gap-1.5 text-[14px] text-moss">
          Read article <ArrowDownRight aria-hidden="true" size={15} />
        </span>
      </span>
    </Link>
  );
}
