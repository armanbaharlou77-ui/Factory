import { NextResponse } from "next/server";
import { apiError, hasDatabaseConfig, supabaseRequest } from "@/lib/supabase-rest";
import { isFixedOtpValid, setAdminSessionCookie } from "@/lib/admin-session";

function normalizePhone(phone) {
  return String(phone || "").trim();
}

export async function POST(request) {
  if (!hasDatabaseConfig()) {
    return apiError(new Error("Supabase env vars are missing."), 400);
  }

  try {
    const payload = await request.json();
    const phone = normalizePhone(payload.phone);
    const code = payload.code;

    if (!phone || !code) {
      return apiError(new Error("شماره موبایل و کد تایید لازم است."), 400);
    }

    const [adminUser] = await supabaseRequest("admin_users", {
      query: { phone: `eq.${phone}`, select: "*" },
    });

    if (!adminUser || !adminUser.is_active) {
      return apiError(
        new Error("این شماره دسترسی ورود به پنل مدیریت را ندارد."),
        403,
      );
    }

    if (!isFixedOtpValid(code)) {
      await supabaseRequest("admin_login_attempts", {
        method: "POST",
        body: { phone, step: "otp_failed" },
        prefer: "return=minimal",
      });

      return apiError(new Error("کد تایید نادرست است."), 401);
    }

    await supabaseRequest("admin_login_attempts", {
      method: "POST",
      body: { phone, step: "otp_verified" },
      prefer: "return=minimal",
    });

    await setAdminSessionCookie(phone);

    return NextResponse.json({ data: { phone, name: adminUser.name } });
  } catch (error) {
    return apiError(error);
  }
}
