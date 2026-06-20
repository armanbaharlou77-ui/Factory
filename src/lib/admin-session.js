import { cookies } from "next/headers";

const COOKIE_NAME = "factory_admin_session";
const EIGHT_HOURS_SECONDS = 60 * 60 * 8;
const FIXED_OTP_CODE = "1175";

export function isFixedOtpValid(code) {
  return String(code || "").trim() === FIXED_OTP_CODE;
}

export async function getAdminPhoneFromCookies() {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value ?? null;
}

export async function setAdminSessionCookie(phone) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, phone, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: EIGHT_HOURS_SECONDS,
    path: "/",
  });
}

export async function clearAdminSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
