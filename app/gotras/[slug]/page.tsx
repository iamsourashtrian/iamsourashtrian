import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { gotras } from "@/data/gotras";

type GotraPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return gotras.map((gotra) => ({ slug: gotra.slug }));
}

export async function generateMetadata({
  params,
}: GotraPageProps): Promise<Metadata> {
  const { slug } = await params;
  const gotra = gotras.find((entry) => entry.slug === slug);
  if (!gotra) return {};

  return {
    title: `${gotra.name} Gotra`,
    description: `${gotra.name} in the Sourashtra ${gotra.ghanam} directory.`,
  };
}

export default async function GotraPage({ params }: GotraPageProps) {
  const { slug } = await params;
  const gotra = gotras.find((entry) => entry.slug === slug);
  if (!gotra) notFound();

  return (
    <article className="min-h-[58vh] pb-20 max-[600px]:pb-[55px]">
      <header className="px-6 pt-[34px] pb-[42px] text-center max-[600px]:px-[22px] max-[600px]:pt-6 max-[600px]:pb-[31px]">
        <Link className="mx-auto mb-[42px] flex w-full max-w-[820px] items-center gap-[9px] text-left text-[13px] tracking-[.1em] text-muted hover:text-moss max-[600px]:mb-[38px] max-[600px]:text-[11px]" href="/gotras">
          <ArrowLeft aria-hidden="true" size={15} /> BACK TO GOTRA DIRECTORY
        </Link>
        <span className="block text-[11px] tracking-[.12em] text-clay">A COMMUNITY GOTRA DIRECTORY</span>
        <h1 className="my-[14px] font-heading text-[clamp(44px,7vw,76px)] font-normal leading-[1.1] tracking-[-.05em]">{gotra.name}</h1>
        <p className="m-0 text-[15px] tracking-[.09em] text-moss">{gotra.ghanam}</p>
      </header>
      <section aria-labelledby="gotra-record-title" className="mx-auto w-[min(100%-48px,720px)] border border-line bg-[#f6f5f1] p-[31px] max-[600px]:mx-[22px] max-[600px]:w-auto max-[600px]:px-5 max-[600px]:py-[23px]">
        <span className="text-[11px] tracking-[.12em] text-clay">LINEAGE RECORD</span>
        <h2 className="mt-[10px] font-heading text-[clamp(26px,4vw,34px)] font-normal leading-[1.25] tracking-[-.03em]" id="gotra-record-title">A name held across generations.</h2>
        <p className="mt-3 text-[15px] leading-[1.85] text-[#625e57] max-[600px]:text-[14px]">
          This directory records <strong>{gotra.name}</strong> under{" "}
          <strong>{gotra.ghanam}</strong>, following the community list. Further
          meaning and lineage details can be added here when they are verified
          with community sources.
        </p>
        <Link className="mt-5 inline-flex items-center gap-2 text-[14px] text-moss hover:text-clay" href="/gotras">
          Explore all gotras <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </section>
    </article>
  );
}
