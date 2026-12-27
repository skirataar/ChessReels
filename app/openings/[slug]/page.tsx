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
  return {
    title: `${opening.name} (${opening.eco}) — Openings Teacher | DoomChess`,
    description: opening.description,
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
