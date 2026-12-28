import { NextRequest, NextResponse } from "next/server";
import prisma, { withDbRetry, sanitizeDbError } from "@/lib/prisma";
import { isGuestUserId } from "@/lib/guestAccount";
import { getOpeningBySlug } from "@/lib/openings";
import { touchUserDailyStreakInDb } from "@/lib/streakServer";

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0",
};

function clampStage(val: unknown): 0 | 1 | 2 | 3 {
  const num = Number(val);
  if (!Number.isFinite(num)) return 3;
  if (num <= 0) return 0;
  if (num === 1) return 1;
  if (num === 2) return 2;
  return 3;
}

export async function GET(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get("chess_reel_session")?.value;
    const url = new URL(request.url);
    const queryUserId = url.searchParams.get("userId");
    const targetUserId = sessionCookie || queryUserId;

    if (!targetUserId || isGuestUserId(targetUserId)) {
      return NextResponse.json(
        { success: true, guest: true, progress: {} },
        { headers: NO_CACHE_HEADERS }
      );
    }

    const rows = await withDbRetry(() =>
      prisma.userOpeningProgress.findMany({
        where: { userId: targetUserId },
        select: { openingSlug: true, lineId: true, stage: true },
      })
    );

    const progress: Record<string, Record<string, 0 | 1 | 2 | 3>> = {};
    for (const row of rows) {
      if (!progress[row.openingSlug]) {
        progress[row.openingSlug] = {};
      }
      const nextStage = clampStage(row.stage);
      const prevStage = progress[row.openingSlug][row.lineId] ?? 0;
      progress[row.openingSlug][row.lineId] = nextStage > prevStage ? nextStage : prevStage;
    }

    return NextResponse.json(
      { success: true, progress },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    console.error("[/api/openings/progress GET] Error:", error);
    return NextResponse.json(
      { error: sanitizeDbError(error) },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const sessionCookie = request.cookies.get("chess_reel_session")?.value;
    const targetUserId =
      sessionCookie || (typeof body?.userId === "string" ? body.userId : null);
    const openingSlug =
      typeof body?.openingSlug === "string" ? body.openingSlug.trim() : "";
    const lineId = typeof body?.lineId === "string" ? body.lineId.trim() : "";
    const requestedStage = body?.stage !== undefined ? clampStage(body.stage) : 3;

    const opening = getOpeningBySlug(openingSlug);
    const validLine = opening?.lines.some((line) => line.id === lineId);
    if (!opening || !validLine) {
      return NextResponse.json(
        { error: "Invalid opening or line identifier." },
        { status: 400 }
      );
    }

    if (!targetUserId || isGuestUserId(targetUserId)) {
      return NextResponse.json({
        success: true,
        guest: true,
        openingSlug,
        lineId,
        stage: requestedStage,
      });
    }

    const userExists = await withDbRetry(() =>
      prisma.user.findUnique({
        where: { id: targetUserId },
        select: { id: true },
      })
    );

    if (!userExists) {
      return NextResponse.json(
        { success: true, guest: true, openingSlug, lineId, stage: requestedStage },
        { status: 200 }
      );
    }

    const existing = await withDbRetry(() =>
      prisma.userOpeningProgress.findUnique({
        where: {
          userId_openingSlug_lineId: {
            userId: targetUserId,
            openingSlug,
            lineId,
          },
        },
        select: { stage: true },
      })
    );

    const finalStage = existing
      ? (Math.max(clampStage(existing.stage), requestedStage) as 0 | 1 | 2 | 3)
      : requestedStage;

    await withDbRetry(() =>
      prisma.userOpeningProgress.upsert({
        where: {
          userId_openingSlug_lineId: {
            userId: targetUserId,
            openingSlug,
            lineId,
          },
        },
        update: {
          stage: finalStage,
          ...(finalStage === 3 ? { masteredAt: new Date() } : {}),
        },
        create: {
          userId: targetUserId,
          openingSlug,
          lineId,
          stage: finalStage,
        },
      })
    );

    const streak = await touchUserDailyStreakInDb(targetUserId, body?.today);

    return NextResponse.json({
      success: true,
      openingSlug,
      lineId,
      stage: finalStage,
      currentStreak: streak?.currentStreak ?? null,
      longestStreak: streak?.longestStreak ?? null,
      streak,
    });
  } catch (error) {
    console.error("[/api/openings/progress POST] Error:", error);
    return NextResponse.json(
      { error: sanitizeDbError(error) },
      { status: 500 }
    );
  }
}
