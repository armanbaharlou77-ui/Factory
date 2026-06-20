import { NextResponse } from "next/server";
import { apiError, hasDatabaseConfig, supabaseRequest } from "@/lib/supabase-rest";

export async function GET(_request, { params }) {
  if (!hasDatabaseConfig()) {
    return NextResponse.json({
      status: "not_configured",
      message: "SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are not set yet.",
      data: null,
    });
  }

  try {
    const { id } = await params;

    const [product] = await supabaseRequest("products", {
      query: {
        id: `eq.${id}`,
        select:
          "*,categories(*),product_attribute_values(*,attribute_definitions(*))",
      },
    });

    if (!product) {
      return apiError(new Error("محصول پیدا نشد."), 404);
    }

    return NextResponse.json({ data: product });
  } catch (error) {
    return apiError(error);
  }
}

export async function DELETE(_request, { params }) {
  if (!hasDatabaseConfig()) {
    return apiError(new Error("Supabase env vars are missing."), 400);
  }

  try {
    const { id } = await params;

    if (!id) {
      return apiError(new Error("شناسه محصول نامعتبر است."), 400);
    }

    // Remove dependent attribute values first (no cascading restriction issue here,
    // but doing it explicitly keeps things tidy for providers without FK cascade).
    await supabaseRequest("product_attribute_values", {
      method: "DELETE",
      query: { product_id: `eq.${id}` },
      prefer: "return=minimal",
    });

    try {
      await supabaseRequest("products", {
        method: "DELETE",
        query: { id: `eq.${id}` },
        prefer: "return=representation",
      });
    } catch (error) {
      if (/foreign key|violates/i.test(error.message)) {
        return apiError(
          new Error(
            "این محصول در سوابق تولید یا فروش استفاده شده و قابل حذف نیست.",
          ),
          409,
        );
      }
      throw error;
    }

    return NextResponse.json({ data: { id } });
  } catch (error) {
    return apiError(error);
  }
}
