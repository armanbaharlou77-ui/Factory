import { NextResponse } from "next/server";
import { apiError, hasDatabaseConfig, supabaseRequest } from "@/lib/supabase-rest";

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

    if (!phone) {
      return apiError(new Error("شماره موبایل را وارد کن."), 400);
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

    await supabaseRequest("admin_login_attempts", {
      method: "POST",
      body: { phone, step: "otp_requested" },
      prefer: "return=minimal",
    });

    // Simulated SMS: in a real deployment an SMS provider would be called here.
    // The code is always the fixed value (1175) for this project, never sent.
    return NextResponse.json({ data: { phone, simulated: true } });
  } catch (error) {
    return apiError(error);
  }
}
