"use server";

import { cookies } from "next/headers";

const COOKIE_NAME = "capsule_unlocked";

export async function verifyPin(
  pin: string,
): Promise<{ success: boolean; error?: string }> {
  const expected = process.env.CAPSULE_PIN ?? "1234";
  if (pin !== expected) {
    return { success: false, error: "Incorrect PIN" };
  }

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "true", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return { success: true };
}

export async function lockCapsule(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}