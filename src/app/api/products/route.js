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
    const data = await supabaseRequest("products", {
      query: {
        select:
          "*,categories(*),product_attribute_values(*,attribute_definitions(*))",
        order: "created_at.desc",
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

    if (!payload.category_id || !payload.name || !payload.code) {
      return apiError(
        new Error("category_id, name and code are required."),
        400,
      );
    }

    const [product] = await supabaseRequest("products", {
      method: "POST",
      body: {
        category_id: payload.category_id,
        name: payload.name,
        code: payload.code,
        description: payload.description ?? null,
        base_price: payload.base_price ?? 0,
        stock: payload.stock ?? 0,
        image_url: payload.image_url ?? null,
        discount_percent: payload.discount_percent ?? 0,
      },
    });

    const attributeRows = Object.entries(payload.attributes ?? {}).map(
      ([attributeId, value]) => ({
        product_id: product.id,
        attribute_id: attributeId,
        value: String(value),
      }),
    );

    if (attributeRows.length > 0) {
      await supabaseRequest("product_attribute_values", {
        method: "POST",
        body: attributeRows,
      });
    }

    return NextResponse.json({ data: product }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
