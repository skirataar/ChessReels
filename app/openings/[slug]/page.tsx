import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OPENINGS, getOpeningBySlug } from "@/lib/openings";
import { OpeningTrainer } from "@/components/OpeningTrainer";

interface OpeningPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return OPENINGS.map((opening) => ({ slug: opening.slug }));
}

export async function generateMetadata({
  params,
}: OpeningPageProps): Promise<Metadata> {
  const { slug } = await params;
  const opening = getOpeningBySlug(slug);
  if (!opening) {
    return { title: "Opening Not Found | DoomChess" };
  }

  const title = `${opening.name} Openings Trainer & Lines | DoomChess`;
  const sideLabel = opening.side === "w" ? "White" : "Black";
  const description = `Master the ${opening.name} (${opening.eco}) for ${sideLabel} with ${opening.lines.length} interactive move-by-move lines, coaching notes, and random position recall drills on DoomChess.`;
  const canonicalUrl = `https://doomchess.online/openings/${opening.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "DoomChess",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function OpeningDetailPage({ params }: OpeningPageProps) {
  const { slug } = await params;
  const opening = getOpeningBySlug(slug);
  if (!opening) {
    notFound();
  }

  return <OpeningTrainer opening={opening} />;
}
