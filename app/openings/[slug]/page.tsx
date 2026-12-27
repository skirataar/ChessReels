import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookOpen, ChevronRight } from "lucide-react";
import { OPENINGS, getOpeningBySlug } from "@/lib/openings";
import { OPENING_GUIDES } from "@/lib/openings/guides";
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
      type: "article",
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

  const guide = OPENING_GUIDES[opening.slug];
  const sideLabel = opening.side === "w" ? "White" : "Black";

  return (
    <div className="min-h-screen w-full bg-[#0a0908] text-[#f5f5f5]">
      {/* Above-the-fold Interactive Trainer (clean & minimalist) */}
      <OpeningTrainer opening={opening} />

      {/* Below-the-fold SSR Editorial Breakdown (always indexed by crawlers, even on Pro-gated openings) */}
      <article className="max-w-3xl mx-auto px-4 pt-10 pb-28 border-t border-white/[0.07]">
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-zinc-400 mb-2.5">
            <span className="inline-flex items-center gap-1.5 text-[#c29b78] font-medium">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Opening Guide</span>
            </span>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-zinc-700" />
            <span>ECO {opening.eco}</span>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-zinc-700" />
            <span>{sideLabel} Repertoire</span>
            {guide?.styleTag && (
              <>
                <span aria-hidden="true" className="w-1 h-1 rounded-full bg-zinc-700" />
                <span>{guide.styleTag}</span>
              </>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f5f5f5]">
            {opening.name} Overview
          </h2>
          <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">
            {opening.description}
          </p>
        </header>

        {/* Core Plan & Pawn Structure */}
        {guide && (
          <section className="mb-9 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#c29b78]">
              Core Plan & Pawn Structure
            </h3>
            <div className="space-y-3.5 text-sm text-zinc-300 leading-relaxed">
              {guide.corePlan.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}

        {/* Key Lines Covered */}
        <section className="mb-9">
          <div className="flex items-center justify-between gap-3 mb-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#c29b78]">
              Key Lines Covered
            </h3>
            <span className="font-mono text-xs text-zinc-500">
              {opening.lines.length} variations
            </span>
          </div>

          <ul className="rounded-xl bg-[#11100e]/60 border border-white/[0.07] divide-y divide-white/[0.06] overflow-hidden">
            {opening.lines.map((line, idx) => (
              <li
                key={line.id}
                className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs sm:text-sm"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-[11px] text-zinc-600 w-5 text-right shrink-0">
                    {idx + 1}.
                  </span>
                  <span className="text-zinc-200 truncate">{line.name}</span>
                </span>
                <span className="font-mono text-[11px] text-zinc-500 shrink-0">
                  {Math.ceil(line.moves.length / 2)} moves
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Who Should Play It */}
        {guide && (
          <section className="mb-8">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#c29b78] mb-2.5">
              Who Should Play It
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {guide.whoShouldPlay}
            </p>
          </section>
        )}

        <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between">
          <Link
            href="/openings"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-[#c29b78] transition-colors"
          >
            <span>Explore all 16 openings</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
          <span className="font-mono text-[11px] text-zinc-600">
            ECO {opening.eco}
          </span>
        </div>
      </article>
    </div>
  );
}
