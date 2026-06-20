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
    const data = await supabaseRequest("sales_orders", {
      query: {
        select: "*,sales_order_items(*,products(*))",
        order: "sold_at.desc",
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

    if (!payload.items?.length) {
      return apiError(new Error("At least one sales item is required."), 400);
    }

    const totalAmount = payload.items.reduce(
      (sum, item) => sum + Number(item.quantity) * Number(item.unit_price),
      0,
    );

    const [order] = await supabaseRequest("sales_orders", {
      method: "POST",
      body: {
        customer_name: payload.customer_name ?? null,
        total_amount: totalAmount,
        sold_at: payload.sold_at ?? new Date().toISOString(),
      },
    });

    const rows = payload.items.map((item) => ({
      sales_order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      unit_price: item.unit_price,
    }));

    await supabaseRequest("sales_order_items", {
      method: "POST",
      body: rows,
    });

    return NextResponse.json({ data: order }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
