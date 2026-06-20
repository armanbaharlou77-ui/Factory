"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { deleteApi, readApi, writeApi } from "@/lib/client-api";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshCart = useCallback(async () => {
    try {
      const payload = await readApi("/api/cart");
      setItems(payload.data?.items ?? []);
    } catch {
      setItems([]);
    }
  }, []);

  const refreshCustomer = useCallback(async () => {
    try {
      const payload = await readApi("/api/customers");
      setCustomer(payload.data ?? null);
    } catch {
      setCustomer(null);
    }
  }, []);

  useEffect(() => {
    Promise.all([refreshCart(), refreshCustomer()]).finally(() =>
      setIsLoading(false),
    );
  }, [refreshCart, refreshCustomer]);

  async function login(name, phone) {
    const payload = await writeApi("/api/customers", { name, phone });
    setCustomer(payload.data);
    await refreshCart();
    return payload.data;
  }

  async function addToCart(productId, quantity = 1) {
    const payload = await writeApi("/api/cart", { product_id: productId, quantity });
    setItems(payload.data?.items ?? []);
  }

  async function updateQuantity(productId, quantity) {
    const payload = await writeApi("/api/cart", {
      product_id: productId,
      quantity,
      replace: true,
    });
    setItems(payload.data?.items ?? []);
  }

  async function removeFromCart(productId) {
    const payload = await deleteApi(`/api/cart?product_id=${productId}`);
    setItems(payload.data?.items ?? []);
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    items,
    itemCount,
    customer,
    isLoading,
    login,
    addToCart,
    updateQuantity,
    removeFromCart,
    refreshCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
