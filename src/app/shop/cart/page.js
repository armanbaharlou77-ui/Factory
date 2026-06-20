"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/shop/CartContext";
import { LoginDialog } from "@/components/shop/LoginDialog";
import { writeApi } from "@/lib/client-api";
import { formatPrice } from "@/lib/format";

function discountedUnitPrice(product) {
  const price = Number(product.base_price) || 0;
  const discount = Number(product.discount_percent) || 0;
  if (discount <= 0) return price;
  return Math.round(price - (price * discount) / 100);
}

export default function CartPage() {
  const {
    items,
    customer,
    isLoading,
    updateQuantity,
    removeFromCart,
    refreshCart,
  } = useCart();
  const [loginOpen, setLoginOpen] = useState(false);
  const [error, setError] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderResult, setOrderResult] = useState(null);
  const [busyProductId, setBusyProductId] = useState("");

  const total = items.reduce(
    (sum, item) => sum + discountedUnitPrice(item.products) * item.quantity,
    0,
  );

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  async function handleQuantityChange(productId, nextQty) {
    setBusyProductId(productId);
    setError("");
    try {
      if (nextQty < 1) {
        await removeFromCart(productId);
      } else {
        await updateQuantity(productId, nextQty);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyProductId("");
    }
  }

  async function handleCheckout() {
    if (!customer) {
      setLoginOpen(true);
      return;
    }
    setIsCheckingOut(true);
    setError("");
    try {
      const payload = await writeApi("/api/checkout", {});
      setOrderResult(payload.data);
      await refreshCart();
    } catch (e) {
      setError(e.message);
    } finally {
      setIsCheckingOut(false);
    }
  }

  /* ── Order success ── */
  if (orderResult) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center lg:px-8">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[var(--green-soft)]">
          <svg
            className="h-10 w-10 text-[var(--green)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="mt-6 text-2xl font-bold text-[var(--ink)]">
          سفارش با موفقیت ثبت شد
        </h1>
        <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
          سفارش شما با شماره پیگیری{" "}
          <span className="  rounded-lg bg-[var(--surface-2)] px-2 py-0.5 text-xs font-bold text-[var(--ink)]">
            {orderResult.id.slice(0, 8)}
          </span>{" "}
          ثبت شد. کارخانه به‌زودی آن را آماده می‌کند.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--blue)] px-7 text-sm font-semibold text-white shadow-[var(--shadow-sm)] transition hover:bg-[var(--blue-dark)]"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
          بازگشت به فروشگاه
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-8 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--ink)]">سبد خرید</h1>
          {!isLoading && items.length > 0 ? (
            <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
              {totalItems} کالا
            </p>
          ) : null}
        </div>
        <Link
          href="/shop"
          className="flex items-center gap-1.5 text-sm text-[var(--ink-muted)] hover:text-[var(--blue-ink)]"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
          ادامه خرید
        </Link>
      </div>

      {/* Loading */}
      {isLoading ? (
        <div className="flex flex-col gap-3">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="flex gap-4 rounded-2xl border border-[var(--border)] bg-white p-4"
            >
              <div className="h-20 w-20 animate-pulse rounded-xl bg-[var(--surface-3)]" />
              <div className="flex flex-1 flex-col gap-2">
                <div className="h-4 w-1/2 animate-pulse rounded-full bg-[var(--surface-3)]" />
                <div className="h-3 w-1/3 animate-pulse rounded-full bg-[var(--surface-3)]" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        /* Empty cart */
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-white px-8 py-16 text-center shadow-[var(--shadow)]">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--surface-2)]">
            <svg
              className="h-8 w-8 text-[var(--ink-faint)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <p className="font-semibold text-[var(--ink)]">
            سبد خرید شما خالی است
          </p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            محصولات دلخواهت رو اضافه کن
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--blue)] px-5 text-sm font-semibold text-white shadow-[var(--shadow-sm)] transition hover:bg-[var(--blue-dark)]"
          >
            مشاهده محصولات
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          {/* ── Items list ── */}
          <div className="flex flex-col gap-3 lg:order-1">
            {items.map((item) => {
              const product = item.products;
              const unitPrice = discountedUnitPrice(product);
              const isBusy = busyProductId === item.product_id;
              const hasDiscount = Number(product?.discount_percent) > 0;

              return (
                <article
                  key={item.product_id}
                  className="flex gap-4 rounded-2xl border border-[var(--border)] bg-white p-4 shadow-[var(--shadow-sm)] transition hover:border-[var(--blue)] hover:shadow-[var(--shadow)]"
                >
                  {/* Thumbnail */}
                  {product?.image_url ? (
                    <Link href={`/shop/${item.product_id}`}>
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="h-20 w-20 shrink-0 rounded-xl border border-[var(--border)] object-cover transition hover:opacity-90"
                      />
                    </Link>
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-2)]">
                      <svg
                        className="h-7 w-7 text-[var(--ink-faint)]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex flex-1 flex-col gap-2 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-[var(--ink)]">
                          {product?.name || "محصول حذف‌شده"}
                        </h3>
                        <div className="mt-0.5 flex items-center gap-2">
                          <span className="  text-xs text-[var(--ink-muted)]">
                            {formatPrice(unitPrice)} تومان
                          </span>
                          {hasDiscount ? (
                            <span className="rounded-md bg-[var(--red-soft)] px-1.5 py-0.5 text-[0.6rem] font-semibold text-[var(--red-ink)]">
                              {product.discount_percent}% تخفیف
                            </span>
                          ) : null}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(item.product_id, 0)}
                        disabled={isBusy}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[var(--ink-faint)] transition hover:bg-[var(--red-soft)] hover:text-[var(--red)] disabled:opacity-40"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>

                    {/* Quantity stepper + line total */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-9 w-fit items-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)]">
                        <button
                          type="button"
                          onClick={() =>
                            handleQuantityChange(
                              item.product_id,
                              item.quantity - 1,
                            )
                          }
                          disabled={isBusy}
                          className="flex h-full w-9 items-center justify-center rounded-r-xl text-[var(--ink-muted)] transition hover:bg-white hover:text-[var(--ink)] disabled:opacity-40"
                        >
                          −
                        </button>
                        <span className="  w-8 text-center text-sm font-bold text-[var(--ink)]">
                          {isBusy ? (
                            <svg
                              className="mx-auto h-3.5 w-3.5 animate-spin text-[var(--blue)]"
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
                          ) : (
                            item.quantity
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleQuantityChange(
                              item.product_id,
                              item.quantity + 1,
                            )
                          }
                          disabled={
                            isBusy || item.quantity >= (product?.stock ?? 0)
                          }
                          className="flex h-full w-9 items-center justify-center rounded-l-xl text-[var(--ink-muted)] transition hover:bg-white hover:text-[var(--ink)] disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>

                      <span className="  text-sm font-bold text-[var(--ink)]">
                        {formatPrice(unitPrice * item.quantity)} تومان
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* ── Order summary ── */}
          <aside className="lg:order-2 h-fit rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow)] lg:sticky lg:top-24">
            <h2 className="font-bold text-[var(--ink)]">خلاصه سفارش</h2>

            <div className="mt-4 flex flex-col gap-2.5 border-b border-[var(--border)] pb-4 text-sm">
              <div className="flex items-center justify-between text-[var(--ink-muted)]">
                <span>تعداد اقلام</span>
                <span className="  font-semibold text-[var(--ink)]">
                  {totalItems}
                </span>
              </div>
              <div className="flex items-center justify-between text-[var(--ink-muted)]">
                <span>هزینه ارسال</span>
                <span className="text-[var(--green-ink)] font-semibold">
                  رایگان
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="font-semibold text-[var(--ink)]">جمع کل</span>
              <div className="text-left">
                <p className="  text-lg font-bold text-[var(--blue-ink)]">
                  {formatPrice(total)}
                </p>
                <p className="text-xs text-[var(--ink-muted)]">تومان</p>
              </div>
            </div>

            {error ? (
              <div className="mt-4 rounded-xl border border-red-200 bg-[var(--red-soft)] px-3 py-2.5 text-xs text-[var(--red-ink)]">
                {error}
              </div>
            ) : null}

            <button
              type="button"
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--blue)] text-sm font-semibold text-white shadow-[var(--shadow-sm)] transition hover:bg-[var(--blue-dark)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isCheckingOut ? (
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
                  در حال ثبت سفارش...
                </>
              ) : (
                <>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                  تکمیل سفارش
                </>
              )}
            </button>

            <p className="mt-3 text-center text-xs text-[var(--ink-faint)]">
              پرداخت امن · ارسال مستقیم از کارخانه
            </p>
          </aside>
        </div>
      )}

      <LoginDialog open={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}
