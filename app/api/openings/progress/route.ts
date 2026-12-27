import { NextRequest, NextResponse } from "next/server";
import prisma, { withDbRetry, sanitizeDbError } from "@/lib/prisma";
import { isGuestUserId } from "@/lib/guestAccount";
import { getOpeningBySlug } from "@/lib/openings";

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0",
};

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
        select: { openingSlug: true, lineId: true },
      })
    );

    const progress: Record<string, string[]> = {};
    for (const row of rows) {
      if (!progress[row.openingSlug]) {
        progress[row.openingSlug] = [];
      }
      if (!progress[row.openingSlug].includes(row.lineId)) {
        progress[row.openingSlug].push(row.lineId);
      }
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
    const targetUserId = sessionCookie || (typeof body?.userId === "string" ? body.userId : null);
    const openingSlug = typeof body?.openingSlug === "string" ? body.openingSlug.trim() : "";
    const lineId = typeof body?.lineId === "string" ? body.lineId.trim() : "";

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
        { success: true, guest: true, openingSlug, lineId },
        { status: 200 }
      );
    }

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
          masteredAt: new Date(),
        },
        create: {
          userId: targetUserId,
          openingSlug,
          lineId,
        },
      })
    );

    return NextResponse.json({
      success: true,
      openingSlug,
      lineId,
    });
  } catch (error) {
    console.error("[/api/openings/progress POST] Error:", error);
    return NextResponse.json(
      { error: sanitizeDbError(error) },
      { status: 500 }
    );
  }
}
