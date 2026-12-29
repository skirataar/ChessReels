import crypto from "crypto";
import type { NextRequest } from "next/server";
import prisma, { withDbRetry } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { isGuestUserId } from "@/lib/guestAccount";

const ALPHANUMERIC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateRandomReferralCode(length = 8): string {
  const bytes = crypto.randomBytes(length);
  let out = "";
  for (let i = 0; i < length; i++) {
    out += ALPHANUMERIC[bytes[i] % ALPHANUMERIC.length];
  }
  return out;
}

export function sanitizeUsernameForCode(username?: string | null): string | null {
  if (!username) return null;
  const cleaned = username.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  if (cleaned.length >= 4 && cleaned.length <= 12) {
    return cleaned;
  }
  return null;
}

/**
 * Ensures a registered User row has a unique `referralCode`, lazily generating one if missing.
 */
export async function ensureUserReferralCode(userId: string): Promise<string | null> {
  if (!userId || isGuestUserId(userId)) return null;

  const user = await withDbRetry(() =>
    prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, referralCode: true, username: true },
    })
  );

  if (!user) return null;
  if (user.referralCode) return user.referralCode;

  const baseFromUsername = sanitizeUsernameForCode(user.username);
  const candidates: string[] = [];
  if (baseFromUsername) candidates.push(baseFromUsername);
  for (let i = 0; i < 6; i++) {
    candidates.push(generateRandomReferralCode(8));
  }

  for (const candidate of candidates) {
    try {
      const existing = await prisma.user.findFirst({
        where: {
          referralCode: { equals: candidate, mode: "insensitive" },
        },
        select: { id: true },
      });
      if (existing) continue;

      const updated = await prisma.user.update({
        where: { id: user.id },
        data: { referralCode: candidate },
        select: { referralCode: true },
      });
      if (updated.referralCode) return updated.referralCode;
    } catch {
      // Unique constraint race; try next candidate
    }
  }

  return null;
}

/**
 * Resolves the currently authenticated DB user from Better Auth session or `chess_reel_session` cookie.
 */
export async function resolveAuthenticatedDbUser(request: NextRequest) {
  // 1. Try Better Auth session
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    const sessionUserId = session?.user?.id;
    const sessionEmail = session?.user?.email;
    if (sessionUserId || sessionEmail) {
      const user = await withDbRetry(() =>
        prisma.user.findFirst({
          where: sessionUserId
            ? { id: sessionUserId }
            : { email: sessionEmail!.toLowerCase() },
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
      if (user && !isGuestUserId(user.id)) {
        return user;
      }
    }
  } catch {
    // Fall back to chess_reel_session cookie
  }

  // 2. Fall back to `chess_reel_session` cookie
  const sessionCookie = request.cookies.get("chess_reel_session")?.value;
  if (!sessionCookie || isGuestUserId(sessionCookie)) {
    return null;
  }

  const user = await withDbRetry(() =>
    prisma.user.findUnique({
      where: { id: sessionCookie },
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

  if (!user || isGuestUserId(user.id)) return null;
  if (!user.email && !user.googleId && !user.passwordHash) return null;

  return user;
}
