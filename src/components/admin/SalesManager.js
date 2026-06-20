"use client";

import { useEffect, useState } from "react";
import { readApi, writeApi } from "@/lib/client-api";
import { formatPrice } from "@/lib/format";
import {
  Badge,
  Button,
  Divider,
  EmptyState,
  Field,
  Input,
  Notice,
  Panel,
  Select,
} from "./FormControls";

export function SalesManager() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({
    customer_name: "",
    product_id: "",
    quantity: "",
    unit_price: "",
  });
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function loadData() {
    const [prodPayload, ordersPayload] = await Promise.all([
      readApi("/api/products"),
      readApi("/api/sales-orders"),
    ]);
    setProducts(prodPayload.data ?? []);
    setOrders(ordersPayload.data ?? []);
    setForm((cur) => ({
      ...cur,
      product_id: cur.product_id || prodPayload.data?.[0]?.id || "",
    }));
  }

  useEffect(() => {
    const t = setTimeout(() => {
      loadData().catch((e) => setError(e.message));
    }, 0);
    return () => clearTimeout(t);
  }, []);

  async function createOrder(e) {
    e.preventDefault();
    setIsSaving(true);
    setError("");
    try {
      await writeApi("/api/sales-orders", {
        customer_name: form.customer_name,
        items: [
          {
            product_id: form.product_id,
            quantity: Number(form.quantity),
            unit_price: Number(form.unit_price),
          },
        ],
      });
      setForm({
        customer_name: "",
        product_id: products[0]?.id || "",
        quantity: "",
        unit_price: "",
      });
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  /* Total revenue across all orders */
  const totalRevenue = orders.reduce(
    (sum, o) => sum + (Number(o.total_amount) || 0),
    0,
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      {/* ── Form ── */}
      <Panel
        title="ثبت فروش"
        description="نسخه پایه فعلاً یک محصول در هر سفارش ثبت می‌کند."
      >
        <form onSubmit={createOrder} className="flex flex-col gap-4">
          {error ? <Notice type="error">{error}</Notice> : null}

          <Field label="نام مشتری">
            <Input
              value={form.customer_name}
              onChange={(e) =>
                setForm((cur) => ({ ...cur, customer_name: e.target.value }))
              }
              placeholder="اختیاری — مثلاً علی رضایی"
            />
          </Field>

          <Field label="محصول">
            <Select
              value={form.product_id}
              onChange={(e) =>
                setForm((cur) => ({ ...cur, product_id: e.target.value }))
              }
              required
            >
              <option value="">انتخاب محصول</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </Select>
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="تعداد">
              <Input
                type="number"
                min="1"
                value={form.quantity}
                onChange={(e) =>
                  setForm((cur) => ({ ...cur, quantity: e.target.value }))
                }
                placeholder="مثلاً ۵"
                required
              />
            </Field>
            <Field label="قیمت واحد (تومان)">
              <Input
                type="number"
                min="0"
                value={form.unit_price}
                onChange={(e) =>
                  setForm((cur) => ({ ...cur, unit_price: e.target.value }))
                }
                placeholder="مثلاً ۱۵۰۰۰۰"
                required
              />
            </Field>
          </div>

          {/* Live total preview */}
          {form.quantity && form.unit_price ? (
            <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-sm">
              <span className="text-[var(--ink-muted)]">جمع این سفارش</span>
              <span className="  font-bold text-[var(--blue-ink)]">
                {formatPrice(Number(form.quantity) * Number(form.unit_price))}{" "}
                تومان
              </span>
            </div>
          ) : null}

          <Button type="submit" disabled={isSaving} size="lg">
            {isSaving ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
                در حال ثبت...
              </>
            ) : (
              "ثبت فروش"
            )}
          </Button>
        </form>
      </Panel>

      {/* ── Orders list ── */}
      <Panel
        title="سوابق فروش"
        description="فروش‌ها از جدول orders و order_items خوانده می‌شوند."
        action={
          orders.length > 0 ? (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-center">
              <p className="  text-sm font-bold text-[var(--blue-ink)]">
                {formatPrice(totalRevenue)}
              </p>
              <p className="text-[0.65rem] text-[var(--ink-muted)]">
                تومان درآمد
              </p>
            </div>
          ) : null
        }
      >
        {orders.length === 0 ? (
          <EmptyState>هنوز فروشی ثبت نشده است.</EmptyState>
        ) : (
          <div className="flex flex-col gap-3">
            {orders.map((order) => {
              const itemCount = order.sales_order_items?.length || 0;
              const amount = Number(order.total_amount) || 0;

              return (
                <article
                  key={order.id}
                  className="rounded-xl border border-[var(--border)] bg-white p-4 shadow-[var(--shadow-sm)] transition hover:border-[var(--blue)] hover:shadow-[var(--shadow)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Avatar */}
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-sm font-bold text-[var(--blue-ink)]">
                        {(order.customer_name || "؟").slice(0, 1)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-[var(--ink)]">
                          {order.customer_name || "مشتری بدون نام"}
                        </h3>
                        <p className="text-xs text-[var(--ink-muted)]">
                          {itemCount} قلم کالا
                        </p>
                      </div>
                    </div>

                    {/* Amount chip */}
                    <div className="shrink-0 rounded-xl border border-[var(--blue-mid)] bg-[var(--blue-soft)] px-3 py-2 text-center">
                      <p className="  text-sm font-bold leading-none text-[var(--blue-ink)]">
                        {formatPrice(amount)}
                      </p>
                      <p className="mt-0.5 text-[0.6rem] text-[var(--blue-ink)]/70">
                        تومان
                      </p>
                    </div>
                  </div>

                  {order.sales_order_items?.length > 0 ? (
                    <>
                      <Divider />
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {order.sales_order_items.map((item, idx) => (
                          <Badge key={idx} variant="default">
                            {item.products?.name ?? "محصول"} × {item.quantity}
                          </Badge>
                        ))}
                      </div>
                    </>
                  ) : null}
                </article>
              );
            })}
          </div>
        )}
      </Panel>
    </div>
  );
}
