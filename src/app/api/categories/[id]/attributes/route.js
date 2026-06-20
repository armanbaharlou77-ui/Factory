import { NextResponse } from "next/server";
import { apiError, hasDatabaseConfig, supabaseRequest } from "@/lib/supabase-rest";

export async function GET(_request, { params }) {
  if (!hasDatabaseConfig()) {
    return NextResponse.json({
      status: "not_configured",
      message: "SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are not set yet.",
      data: [],
    });
  }

  try {
    const { id } = await params;
    const data = await supabaseRequest("attribute_definitions", {
      query: {
        select: "*",
        category_id: `eq.${id}`,
        order: "sort_order.asc",
      },
    });

    return NextResponse.json({ data });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request, { params }) {
  try {
    const { id } = await params;
    const payload = await request.json();

    if (!payload.name || !payload.data_type) {
      return apiError(new Error("Attribute name and data_type are required."), 400);
    }

    const data = await supabaseRequest("attribute_definitions", {
      method: "POST",
      body: {
        category_id: id,
        name: payload.name,
        data_type: payload.data_type,
        is_required: Boolean(payload.is_required),
        sort_order: payload.sort_order ?? 0,
      },
    });

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
