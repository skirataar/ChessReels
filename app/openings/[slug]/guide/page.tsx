import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { OPENINGS, getOpeningBySlug } from "@/lib/openings";
import { OPENING_GUIDES } from "@/lib/openings/guides";

interface OpeningGuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return OPENINGS.map((opening) => ({ slug: opening.slug }));
}

export async function generateMetadata({
  params,
}: OpeningGuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const opening = getOpeningBySlug(slug);
  if (!opening) {
    return { title: "Opening Guide Not Found | DoomChess" };
  }

  const title = `${opening.name} Guide & Key Lines | DoomChess`;
  const sideLabel = opening.side === "w" ? "White" : "Black";
  const description = `Learn the core plan, pawn structure, and ${opening.lines.length} essential ${opening.name} (${opening.eco}) variations for ${sideLabel}, then drill them interactively on DoomChess.`;
  const canonicalUrl = `https://doomchess.online/openings/${opening.slug}/guide`;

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

export default async function OpeningGuidePage({ params }: OpeningGuidePageProps) {
  const { slug } = await params;
  const opening = getOpeningBySlug(slug);
  if (!opening) {
    notFound();
  }

  const guide = OPENING_GUIDES[opening.slug];
  const sideLabel = opening.side === "w" ? "White" : "Black";

  return (
    <div className="min-h-screen w-full bg-[#0a0908] text-[#f5f5f5] selection:bg-[#c29b78] selection:text-[#0a0908]">
      <article className="max-w-3xl mx-auto px-5 py-10 pb-28">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between gap-4 mb-9">
          <Link
            href={`/openings/${opening.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-[#c29b78] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Trainer</span>
          </Link>

          <Link
            href="/openings"
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            All Openings
          </Link>
        </div>

        {/* Guide Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-zinc-400 mb-3">
            <span className="inline-flex items-center gap-1.5 text-[#c29b78] font-medium">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Opening Guide</span>
            </span>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-zinc-700" />
            <span>ECO {opening.eco}</span>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-zinc-700" />
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`inline-block w-2 h-2 rounded-[2px] ${
                  opening.side === "w"
                    ? "bg-[#f0d9b5] border border-white/40"
                    : "bg-[#1a1816] border border-white/35"
                }`}
              />
              <span>{sideLabel}</span>
            </span>
            {guide?.styleTag && (
              <>
                <span aria-hidden="true" className="w-1 h-1 rounded-full bg-zinc-700" />
                <span>{guide.styleTag}</span>
              </>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#f5f5f5]">
            {opening.name}
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 mt-2 leading-relaxed max-w-2xl">
            {opening.description}
          </p>
        </header>

        {/* Core Plan & Pawn Structure */}
        {guide && (
          <section className="mb-10 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#c29b78]">
              Core Plan & Pawn Structure
            </h2>
            <div className="space-y-4 text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
              {guide.corePlan.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}

        {/* Key Lines Covered */}
        <section className="mb-10">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#c29b78]">
              Key Lines Covered
            </h2>
            <span className="font-mono text-xs text-zinc-500">
              {opening.lines.length} variations
            </span>
          </div>

          <ul className="rounded-2xl bg-[#11100e]/60 border border-white/[0.07] divide-y divide-white/[0.06] overflow-hidden">
            {opening.lines.map((line, idx) => (
              <li
                key={line.id}
                className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 text-xs sm:text-sm"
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
          <section className="mb-10">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#c29b78] mb-3">
              Who Should Play It
            </h2>
            <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
              {guide.whoShouldPlay}
            </p>
          </section>
        )}

        {/* Bottom Practice CTA */}
        <div className="pt-8 border-t border-white/[0.07]">
          <Link
            href={`/openings/${opening.slug}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-sm font-bold transition-colors"
          >
            <span>Practice {opening.name}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.2]" />
          </Link>
        </div>
      </article>
    </div>
  );
}
