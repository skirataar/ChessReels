import { NextRequest, NextResponse } from "next/server";
import prisma, { withDbRetry, sanitizeDbError } from "@/lib/prisma";
import { isGuestUserId } from "@/lib/guestAccount";
import {
  ensureUserReferralCode,
  resolveAuthenticatedDbUser,
} from "@/lib/referrals";

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0",
};

export async function GET(request: NextRequest) {
  try {
    let user = await resolveAuthenticatedDbUser(request);

    if (!user) {
      const { searchParams } = new URL(request.url);
      const queryUserId = searchParams.get("userId");
      if (queryUserId && !isGuestUserId(queryUserId)) {
        const found = await withDbRetry(() =>
          prisma.user.findUnique({
            where: { id: queryUserId },
            select: {
              id: true,
              username: true,
              displayName: true,
              email: true,
              referralCode: true,
              referredById: true,
              googleId: true,
              passwordHash: true,
            },
          })
        );
        if (found && (found.email || found.googleId || found.passwordHash)) {
          user = found;
        }
      }
    }

    if (!user) {
      return NextResponse.json(
        { guest: true, referralCode: null, referralCount: 0 },
        { headers: NO_CACHE_HEADERS }
      );
    }

    const referralCode =
      user.referralCode || (await ensureUserReferralCode(user.id));

    const referralCount = await withDbRetry(() =>
      prisma.user.count({
        where: { referredById: user!.id },
      })
    );

    return NextResponse.json(
      {
        success: true,
        referralCode,
        referralCount,
        referredById: user.referredById ?? null,
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    if ((error as { digest?: string })?.digest === "NEXT_PRERENDER_INTERRUPTED") {
      throw error;
    }
    console.error("[/api/referrals GET] Error:", error);
    return NextResponse.json(
      { error: sanitizeDbError(error) || "Failed to fetch referral info." },
      { status: 500 }
    );
  }
}
