import { NextResponse } from "next/server";
import {
  apiError,
  getOrCreateCart,
  hasDatabaseConfig,
  supabaseRequest,
} from "@/lib/supabase-rest";
import { getCustomerIdFromCookies } from "@/lib/customer-session";

export async function GET() {
  if (!hasDatabaseConfig()) {
    return NextResponse.json({ data: { items: [] } });
  }

  try {
    const customerId = await getCustomerIdFromCookies();

    if (!customerId) {
      return NextResponse.json({ data: { items: [] } });
    }

    const [cart] = await supabaseRequest("carts", {
      query: { customer_id: `eq.${customerId}`, select: "*" },
    });

    if (!cart) {
      return NextResponse.json({ data: { items: [] } });
    }

    const items = await supabaseRequest("cart_items", {
      query: { cart_id: `eq.${cart.id}`, select: "*,products(*)" },
    });

    return NextResponse.json({ data: { cart_id: cart.id, items } });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request) {
  if (!hasDatabaseConfig()) {
    return apiError(new Error("Supabase env vars are missing."), 400);
  }

  try {
    const customerId = await getCustomerIdFromCookies();

    if (!customerId) {
      return apiError(new Error("لطفاً ابتدا وارد شوید."), 401);
    }

    const payload = await request.json();
    const productId = payload.product_id;
    const quantity = Number(payload.quantity ?? 1);

    if (!productId || quantity < 1) {
      return apiError(new Error("محصول و تعداد معتبر لازم است."), 400);
    }

    const [product] = await supabaseRequest("products", {
      query: { id: `eq.${productId}`, select: "id,stock" },
    });

    if (!product) {
      return apiError(new Error("محصول پیدا نشد."), 404);
    }

    const cart = await getOrCreateCart(customerId);

    const [existingItem] = await supabaseRequest("cart_items", {
      query: {
        cart_id: `eq.${cart.id}`,
        product_id: `eq.${productId}`,
        select: "*",
      },
    });

    const nextQuantity = payload.replace
      ? quantity
      : (existingItem?.quantity ?? 0) + quantity;

    if (nextQuantity > product.stock) {
      return apiError(
        new Error(`فقط ${product.stock} عدد از این محصول موجود است.`),
        409,
      );
    }

    if (existingItem) {
      await supabaseRequest("cart_items", {
        method: "PATCH",
        query: { cart_id: `eq.${cart.id}`, product_id: `eq.${productId}` },
        body: { quantity: nextQuantity },
        prefer: "return=minimal",
      });
    } else {
      await supabaseRequest("cart_items", {
        method: "POST",
        body: { cart_id: cart.id, product_id: productId, quantity: nextQuantity },
        prefer: "return=minimal",
      });
    }

    const items = await supabaseRequest("cart_items", {
      query: { cart_id: `eq.${cart.id}`, select: "*,products(*)" },
    });

    return NextResponse.json({ data: { cart_id: cart.id, items } }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}

export async function DELETE(request) {
  if (!hasDatabaseConfig()) {
    return apiError(new Error("Supabase env vars are missing."), 400);
  }

  try {
    const customerId = await getCustomerIdFromCookies();

    if (!customerId) {
      return apiError(new Error("لطفاً ابتدا وارد شوید."), 401);
    }

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("product_id");

    const [cart] = await supabaseRequest("carts", {
      query: { customer_id: `eq.${customerId}`, select: "*" },
    });

    if (!cart) {
      return NextResponse.json({ data: { items: [] } });
    }

    if (productId) {
      await supabaseRequest("cart_items", {
        method: "DELETE",
        query: { cart_id: `eq.${cart.id}`, product_id: `eq.${productId}` },
        prefer: "return=minimal",
      });
    } else {
      await supabaseRequest("cart_items", {
        method: "DELETE",
        query: { cart_id: `eq.${cart.id}` },
        prefer: "return=minimal",
      });
    }

    const items = await supabaseRequest("cart_items", {
      query: { cart_id: `eq.${cart.id}`, select: "*,products(*)" },
    });

    return NextResponse.json({ data: { cart_id: cart.id, items } });
  } catch (error) {
    return apiError(error);
  }
}
