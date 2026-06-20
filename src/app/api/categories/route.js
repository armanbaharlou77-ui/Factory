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
    const data = await supabaseRequest("categories", {
      query: {
        select: "*,attribute_definitions(*)",
        order: "name.asc",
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

    if (!payload.name) {
      return apiError(new Error("Category name is required."), 400);
    }

    const data = await supabaseRequest("categories", {
      method: "POST",
      body: {
        name: payload.name,
        description: payload.description ?? null,
      },
    });

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
