import { NextResponse } from "next/server";
import { apiError, hasDatabaseConfig, supabaseRequest } from "@/lib/supabase-rest";
import { getCustomerIdFromCookies, setCustomerIdCookie } from "@/lib/customer-session";

function normalizePhone(phone) {
  return String(phone || "").trim();
}

export async function GET() {
  if (!hasDatabaseConfig()) {
    return NextResponse.json({ data: null });
  }

  try {
    const customerId = await getCustomerIdFromCookies();

    if (!customerId) {
      return NextResponse.json({ data: null });
    }

    const [customer] = await supabaseRequest("customers", {
      query: { id: `eq.${customerId}`, select: "*" },
    });

    return NextResponse.json({ data: customer ?? null });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request) {
  if (!hasDatabaseConfig()) {
    return apiError(new Error("Supabase env vars are missing."), 400);
  }

  try {
    const payload = await request.json();
    const name = String(payload.name || "").trim();
    const phone = normalizePhone(payload.phone);

    if (!name || !phone) {
      return apiError(new Error("نام و شماره موبایل الزامی است."), 400);
    }

    const [existing] = await supabaseRequest("customers", {
      query: { phone: `eq.${phone}`, select: "*" },
    });

    let customer = existing;

    if (!customer) {
      const [created] = await supabaseRequest("customers", {
        method: "POST",
        body: { name, phone },
      });
      customer = created;
    } else if (existing.name !== name) {
      const [updated] = await supabaseRequest("customers", {
        method: "PATCH",
        query: { id: `eq.${existing.id}` },
        body: { name },
        prefer: "return=representation",
      });
      customer = updated;
    }

    await setCustomerIdCookie(customer.id);

    return NextResponse.json({ data: customer }, { status: 201 });
  } catch (error) {
    if (/duplicate key|already exists/i.test(error.message)) {
      return apiError(new Error("این شماره موبایل قبلاً ثبت شده است."), 409);
    }
    return apiError(error);
  }
}
