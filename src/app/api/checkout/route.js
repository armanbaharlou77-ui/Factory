import { NextResponse } from "next/server";
import { apiError, hasDatabaseConfig, supabaseRequest } from "@/lib/supabase-rest";
import { getCustomerIdFromCookies } from "@/lib/customer-session";

export async function POST() {
  if (!hasDatabaseConfig()) {
    return apiError(new Error("Supabase env vars are missing."), 400);
  }

  try {
    const customerId = await getCustomerIdFromCookies();

    if (!customerId) {
      return apiError(new Error("لطفاً ابتدا وارد شوید."), 401);
    }

    const [customer] = await supabaseRequest("customers", {
      query: { id: `eq.${customerId}`, select: "*" },
    });

    if (!customer) {
      return apiError(new Error("مشتری پیدا نشد."), 404);
    }

    const [cart] = await supabaseRequest("carts", {
      query: { customer_id: `eq.${customerId}`, select: "*" },
    });

    if (!cart) {
      return apiError(new Error("سبد خرید خالی است."), 400);
    }

    const items = await supabaseRequest("cart_items", {
      query: { cart_id: `eq.${cart.id}`, select: "*,products(*)" },
    });

    if (!items.length) {
      return apiError(new Error("سبد خرید خالی است."), 400);
    }

    for (const item of items) {
      if (!item.products || item.quantity > item.products.stock) {
        return apiError(
          new Error(
            `موجودی «${item.products?.name || "محصول"}» کافی نیست.`,
          ),
          409,
        );
      }
    }

    const totalAmount = items.reduce((sum, item) => {
      const price = Number(item.products.base_price) || 0;
      const discount = Number(item.products.discount_percent) || 0;
      const finalPrice = discount > 0 ? price - (price * discount) / 100 : price;
      return sum + finalPrice * item.quantity;
    }, 0);

    const [order] = await supabaseRequest("sales_orders", {
      method: "POST",
      body: {
        customer_name: customer.name,
        customer_id: customer.id,
        total_amount: totalAmount,
      },
    });

    const orderItemRows = items.map((item) => {
      const price = Number(item.products.base_price) || 0;
      const discount = Number(item.products.discount_percent) || 0;
      const finalPrice = discount > 0 ? price - (price * discount) / 100 : price;

      return {
        sales_order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity,
        unit_price: finalPrice,
      };
    });

    await supabaseRequest("sales_order_items", {
      method: "POST",
      body: orderItemRows,
      prefer: "return=minimal",
    });

    for (const item of items) {
      await supabaseRequest("products", {
        method: "PATCH",
        query: { id: `eq.${item.product_id}` },
        body: { stock: item.products.stock - item.quantity },
        prefer: "return=minimal",
      });
    }

    await supabaseRequest("cart_items", {
      method: "DELETE",
      query: { cart_id: `eq.${cart.id}` },
      prefer: "return=minimal",
    });

    return NextResponse.json({ data: order }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
