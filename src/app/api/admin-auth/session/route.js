import { NextResponse } from "next/server";
import { getAdminPhoneFromCookies } from "@/lib/admin-session";

export async function GET() {
  const phone = await getAdminPhoneFromCookies();
  return NextResponse.json({ data: phone ? { phone } : null });
}
