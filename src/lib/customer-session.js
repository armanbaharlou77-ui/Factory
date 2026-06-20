import { cookies } from "next/headers";

const COOKIE_NAME = "factory_customer_id";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export async function getCustomerIdFromCookies() {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value ?? null;
}

export async function setCustomerIdCookie(customerId) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, customerId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: ONE_YEAR_SECONDS,
    path: "/",
  });
}

export async function clearCustomerIdCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
