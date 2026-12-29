"use client";

import { useEffect, useRef, useCallback } from "react";
import { isGuestAccount } from "@/lib/guestAccount";

const REF_STORAGE_KEY = "doomchess_ref";
const REF_COOKIE_NAME = "doomchess_ref";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

function sanitizeReferralCode(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/[^a-zA-Z0-9_-]/g, "");
  if (trimmed.length < 3 || trimmed.length > 32) return null;
  return trimmed;
}

function readReferralCookie(): string | null {
  if (typeof document === "undefined") return null;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const [k, ...rest] = part.trim().split("=");
    if (k === REF_COOKIE_NAME) {
      return sanitizeReferralCode(decodeURIComponent(rest.join("=")));
    }
  }
  return null;
}

function persistReferralCode(code: string): void {
  try {
    window.localStorage.setItem(REF_STORAGE_KEY, code);
  } catch {}
  try {
    const secureFlag =
      typeof window !== "undefined" && window.location.protocol === "https:"
        ? "; Secure"
        : "";
    document.cookie = `${REF_COOKIE_NAME}=${encodeURIComponent(
      code
    )}; max-age=${COOKIE_MAX_AGE}; path=/; SameSite=Lax${secureFlag}`;
  } catch {}
}

function clearReferralCode(): void {
  try {
    window.localStorage.removeItem(REF_STORAGE_KEY);
  } catch {}
  try {
    document.cookie = `${REF_COOKIE_NAME}=; max-age=0; path=/; SameSite=Lax`;
  } catch {}
}

function getStoredReferralCode(): string | null {
  try {
    const fromStorage = sanitizeReferralCode(
      window.localStorage.getItem(REF_STORAGE_KEY)
    );
    if (fromStorage) return fromStorage;
  } catch {}
  return readReferralCookie();
}

export function ReferralCapture() {
  const claimingRef = useRef(false);

  const attemptClaimIfLoggedIn = useCallback(async () => {
    if (typeof window === "undefined" || claimingRef.current) return;

    const code = getStoredReferralCode();
    if (!code) return;

    try {
      const rawAccount = window.localStorage.getItem("chess_reel_account");
      if (!rawAccount) return;
      const parsed = JSON.parse(rawAccount);
      if (!parsed?.id || isGuestAccount(parsed)) return;
    } catch {
      return;
    }

    claimingRef.current = true;
    try {
      const res = await fetch("/api/referrals/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      if (res.ok || res.status === 400 || res.status === 404) {
        clearReferralCode();
      }

      if (res.ok) {
        window.dispatchEvent(new Event("friends-updated"));
        window.dispatchEvent(new Event("referrals-updated"));
      }
    } catch {
      // Transient network error: keep stored code so next session load retries cleanly
    } finally {
      claimingRef.current = false;
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const params = new URLSearchParams(window.location.search);
      const refFromQuery = sanitizeReferralCode(params.get("ref"));
      if (refFromQuery) {
        persistReferralCode(refFromQuery);
      }
    } catch {}

    attemptClaimIfLoggedIn();

    window.addEventListener("account-updated", attemptClaimIfLoggedIn);
    window.addEventListener("plan-updated", attemptClaimIfLoggedIn);
    window.addEventListener("storage", attemptClaimIfLoggedIn);

    return () => {
      window.removeEventListener("account-updated", attemptClaimIfLoggedIn);
      window.removeEventListener("plan-updated", attemptClaimIfLoggedIn);
      window.removeEventListener("storage", attemptClaimIfLoggedIn);
    };
  }, [attemptClaimIfLoggedIn]);

  return null;
}
