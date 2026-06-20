import { NextResponse } from "next/server";
import { apiError, hasDatabaseConfig, supabaseRequest } from "@/lib/supabase-rest";

export async function DELETE(_request, { params }) {
  if (!hasDatabaseConfig()) {
    return apiError(new Error("Supabase env vars are missing."), 400);
  }

  try {
    const { id } = await params;

    if (!id) {
      return apiError(new Error("شناسه دسته نامعتبر است."), 400);
    }

    try {
      await supabaseRequest("categories", {
        method: "DELETE",
        query: { id: `eq.${id}` },
        prefer: "return=representation",
      });
    } catch (error) {
      if (/foreign key|violates/i.test(error.message)) {
        return apiError(
          new Error(
            "این دسته دارای محصول است و قابل حذف نیست. ابتدا محصولات آن را حذف کنید.",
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
