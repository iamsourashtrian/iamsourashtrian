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
    <article className="gotra-detail-page">
      <header className="gotra-detail-header">
        <Link className="back-link" href="/gotras">
          <ArrowLeft aria-hidden="true" size={15} /> BACK TO GOTRA DIRECTORY
        </Link>
        <span className="feature-eyebrow">A COMMUNITY GOTRA DIRECTORY</span>
        <h1>{gotra.name}</h1>
        <p>{gotra.ghanam}</p>
      </header>
      <section aria-labelledby="gotra-record-title" className="gotra-record">
        <span className="section-eyebrow">LINEAGE RECORD</span>
        <h2 id="gotra-record-title">A name held across generations.</h2>
        <p>
          This directory records <strong>{gotra.name}</strong> under{" "}
          <strong>{gotra.ghanam}</strong>, following the community list. Further
          meaning and lineage details can be added here when they are verified
          with community sources.
        </p>
        <Link className="gotra-return-link" href="/gotras">
          Explore all gotras <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </section>
    </article>
  );
}
