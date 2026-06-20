import { NextResponse } from "next/server";
import { apiError, hasDatabaseConfig, supabaseRequest } from "@/lib/supabase-rest";

export async function GET() {
  if (!hasDatabaseConfig()) {
    return NextResponse.json({
      status: "not_configured",
      message: "SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are not set yet.",
      data: [],
    });
  }

  try {
    const data = await supabaseRequest("production_batches", {
      query: {
        select: "*,products(*)",
        order: "produced_at.desc",
      },
    });

    return NextResponse.json({ data });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request) {
  try {
    const payload = await request.json();

    if (!payload.product_id || !payload.quantity) {
      return apiError(new Error("product_id and quantity are required."), 400);
    }

    const data = await supabaseRequest("production_batches", {
      method: "POST",
      body: {
        product_id: payload.product_id,
        quantity: payload.quantity,
        status: payload.status ?? "completed",
        produced_at: payload.produced_at ?? new Date().toISOString(),
        note: payload.note ?? null,
      },
    });

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
