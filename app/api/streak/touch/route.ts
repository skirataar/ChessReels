import { NextRequest, NextResponse } from "next/server";
import { isGuestUserId } from "@/lib/guestAccount";
import { sanitizeDbError } from "@/lib/prisma";
import { touchUserDailyStreakInDb } from "@/lib/streakServer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const sessionCookie = request.cookies.get("chess_reel_session")?.value;
    const targetUserId =
      sessionCookie || (typeof body?.userId === "string" ? body.userId : null);

    if (!targetUserId || isGuestUserId(targetUserId)) {
      return NextResponse.json({ success: true, guest: true });
    }

    const streak = await touchUserDailyStreakInDb(targetUserId, body?.today);
    if (!streak) {
      return NextResponse.json({ success: true, guest: true });
    }

    return NextResponse.json({
      success: true,
      streak,
    });
  } catch (error) {
    console.error("[/api/streak/touch POST] Error:", error);
    return NextResponse.json(
      { error: sanitizeDbError(error) },
      { status: 500 }
    );
  }
}
