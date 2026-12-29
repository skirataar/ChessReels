import { NextRequest, NextResponse } from "next/server";
import prisma, { withDbRetry, sanitizeDbError } from "@/lib/prisma";
import { resolveAuthenticatedDbUser } from "@/lib/referrals";

async function ensureMutualFriendship(userAId: string, userBId: string) {
  await withDbRetry(() =>
    prisma.friendship.upsert({
      where: {
        userId_friendId: { userId: userAId, friendId: userBId },
      },
      create: { userId: userAId, friendId: userBId, status: "ACCEPTED" },
      update: { status: "ACCEPTED" },
    })
  );

  await withDbRetry(() =>
    prisma.friendship.upsert({
      where: {
        userId_friendId: { userId: userBId, friendId: userAId },
      },
      create: { userId: userBId, friendId: userAId, status: "ACCEPTED" },
      update: { status: "ACCEPTED" },
    })
  );

  await withDbRetry(() =>
    prisma.friendRequest.updateMany({
      where: {
        OR: [
          { senderId: userAId, receiverId: userBId },
          { senderId: userBId, receiverId: userAId },
        ],
        status: "pending",
      },
      data: { status: "accepted" },
    })
  );
}

export async function POST(request: NextRequest) {
  try {
    const currentUser = await resolveAuthenticatedDbUser(request);
    if (!currentUser) {
      return NextResponse.json(
        { error: "Authentication required to claim a referral." },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const rawCode = typeof body?.code === "string" ? body.code.trim() : "";
    if (!rawCode || rawCode.length > 32) {
      return NextResponse.json(
        { error: "Valid referral code is required." },
        { status: 400 }
      );
    }

    const referrer = await withDbRetry(() =>
      prisma.user.findFirst({
        where: {
          referralCode: { equals: rawCode, mode: "insensitive" },
        },
        select: {
          id: true,
          username: true,
          displayName: true,
          referralCode: true,
        },
      })
    );

    if (!referrer) {
      return NextResponse.json(
        { error: "Referral code not found." },
        { status: 404 }
      );
    }

    if (referrer.id === currentUser.id) {
      return NextResponse.json(
        { error: "Self-referrals are not permitted." },
        { status: 400 }
      );
    }

    // Idempotent handling if already referred
    if (currentUser.referredById) {
      if (currentUser.referredById === referrer.id) {
        await ensureMutualFriendship(referrer.id, currentUser.id);
      }
      return NextResponse.json({
        success: true,
        alreadyClaimed: true,
        referrer: {
          id: referrer.id,
          username: referrer.username,
          displayName: referrer.displayName,
        },
      });
    }

    await withDbRetry(() =>
      prisma.user.update({
        where: { id: currentUser.id },
        data: { referredById: referrer.id },
      })
    );

    await ensureMutualFriendship(referrer.id, currentUser.id);

    return NextResponse.json({
      success: true,
      claimed: true,
      referrer: {
        id: referrer.id,
        username: referrer.username,
        displayName: referrer.displayName,
      },
    });
  } catch (error) {
    console.error("[/api/referrals/claim POST] Error:", error);
    return NextResponse.json(
      { error: sanitizeDbError(error) || "Failed to claim referral." },
      { status: 500 }
    );
  }
}
