"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { readApi } from "@/lib/client-api";
import { useCart } from "@/components/shop/CartContext";
import { LoginDialog } from "@/components/shop/LoginDialog";
import { formatPrice, discountedPrice } from "@/lib/format";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { customer, addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loginOpen, setLoginOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("success");

  useEffect(() => {
    readApi(`/api/products/${id}`)
      .then((payload) => setProduct(payload.data))
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, [id]);

  async function addCurrentQuantity() {
    setIsAdding(true);
    setFeedback("");
    try {
      await addToCart(product.id, quantity);
      setFeedback("به سبد خرید اضافه شد ✓");
      setFeedbackType("success");
    } catch (e) {
      setFeedback(e.message);
      setFeedbackType("error");
    } finally {
      setIsAdding(false);
    }
  }

  async function handleAddToCart() {
    if (!customer) {
      setLoginOpen(true);
      return;
    }
    await addCurrentQuantity();
  }

  /* ── Loading skeleton ── */
  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-10 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-2xl bg-[var(--surface-3)]" />
          <div className="flex flex-col gap-4 pt-4">
            <div className="h-3 w-24 animate-pulse rounded-full bg-[var(--surface-3)]" />
            <div className="h-7 w-2/3 animate-pulse rounded-xl bg-[var(--surface-3)]" />
            <div className="h-4 w-1/3 animate-pulse rounded-full bg-[var(--surface-3)]" />
            <div className="h-20 animate-pulse rounded-xl bg-[var(--surface-3)]" />
            <div className="h-11 animate-pulse rounded-xl bg-[var(--surface-3)]" />
          </div>
        </div>
      </div>
    );
  }

  /* ── Error / not found ── */
  if (error || !product) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center lg:px-8">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--red-soft)]">
          <svg
            className="h-8 w-8 text-[var(--red)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h1 className="text-xl font-bold text-[var(--ink)]">محصول پیدا نشد</h1>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">
          {error || "این محصول وجود ندارد یا حذف شده است."}
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--blue)] px-5 text-sm font-semibold text-white shadow-[var(--shadow-sm)] transition hover:bg-[var(--blue-dark)]"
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

  const isOutOfStock = Number(product.stock) <= 0;
  const hasDiscount = Number(product.discount_percent) > 0;
  const finalPrice = discountedPrice(
    product.base_price,
    product.discount_percent,
  );
  const attributeValues = product.product_attribute_values ?? [];

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-[var(--ink-muted)]">
        <Link href="/shop" className="hover:text-[var(--blue-ink)]">
          فروشگاه
        </Link>
        <svg
          className="h-3 w-3 rotate-180 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        {product.categories?.name ? (
          <>
            <span>{product.categories.name}</span>
            <svg
              className="h-3 w-3 rotate-180 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </>
        ) : null}
        <span className="truncate text-[var(--ink)]">{product.name}</span>
      </nav>

      <div className="grid gap-6 md:gap-8 md:grid-cols-2">
        {/* ── Image panel ── */}
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] shadow-[var(--shadow)]">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-[var(--ink-faint)]">
              <svg
                className="h-16 w-16 opacity-30"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span className="text-sm">بدون عکس</span>
            </div>
          )}

          {isOutOfStock ? (
            <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[2px]">
              <span className="rounded-xl bg-[var(--ink)]/80 px-4 py-2 text-sm font-bold text-white">
                ناموجود
              </span>
            </div>
          ) : null}

          {hasDiscount ? (
            <span className="absolute right-4 top-4 rounded-xl bg-[var(--red)] px-3 py-1 text-sm font-bold text-white shadow-sm">
              {product.discount_percent}٪ تخفیف
            </span>
          ) : null}
        </div>

        {/* ── Info panel ── */}
        <div className="flex flex-col gap-5">
          {/* Name & SKU */}
          <div>
            <p className="  text-xs text-[var(--ink-faint)]">{product.code}</p>
            <h1 className="mt-1 text-2xl font-bold text-[var(--ink)] leading-snug">
              {product.name}
            </h1>
            {product.categories?.name ? (
              <span className="mt-2 inline-flex rounded-lg bg-[var(--blue-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--blue-ink)]">
                {product.categories.name}
              </span>
            ) : null}
          </div>

          {/* Price block */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
            {/* Stock indicator */}
            <div className=" flex items-center gap-2 text-sm">
              <div
                className={`h-2 w-2 rounded-full ${isOutOfStock ? "bg-[var(--red)]" : "bg-[var(--green)]"}`}
              />
              <span
                className={
                  isOutOfStock
                    ? "text-[var(--red-ink)]"
                    : "text-[var(--green-ink)]"
                }
              >
                {isOutOfStock ? "ناموجود" : `${product.stock} عدد در انبار`}
              </span>
            </div>
            <div className="flex flex-col items-end p-2">
              {hasDiscount ? (
                <span className=" text-sm text-[var(--ink-faint)] line-through sm:text-base">
                  {formatPrice(product.base_price)}
                </span>
              ) : null}
              <span className="flex items-center gap-2 text-xl font-bold text-[var(--blue-ink)] sm:text-2xl">
                <span className="mr-1 text-sm font-normal text-[var(--ink-muted)]">
                  تومان
                </span>
                {formatPrice(finalPrice)}
              </span>
            </div>
          </div>

          {/* Description */}
          {product.description ? (
            <p className="text-sm leading-7 text-[var(--ink-2)]">
              {product.description}
            </p>
          ) : null}

          {/* Attributes table */}
          {attributeValues.length > 0 ? (
            <div className="rounded-2xl border border-[var(--border)] bg-white p-4 shadow-[var(--shadow-sm)]">
              <p className="mb-3 text-xs font-semibold text-[var(--ink-muted)]">
                مشخصات فنی
              </p>
              <dl className="grid grid-cols-2 gap-3">
                {attributeValues.map((av) => (
                  <div
                    key={av.attribute_id}
                    className="rounded-xl bg-[var(--surface-2)] p-2.5"
                  >
                    <dt className="text-[0.65rem] text-[var(--ink-faint)]">
                      {av.attribute_definitions?.name}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
                      {av.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {/* Quantity stepper + Add to cart */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Stepper */}
            <div className="flex h-11 items-center rounded-xl border border-[var(--border)] bg-white shadow-[var(--shadow-sm)]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-full w-11 items-center justify-center rounded-r-xl text-xl text-[var(--ink-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
              >
                −
              </button>
              <span className=" w-10 text-center text-sm font-bold text-[var(--ink)]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock || 1, q + 1))
                }
                className="flex h-full w-11 items-center justify-center rounded-l-xl text-xl text-[var(--ink-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
              >
                +
              </button>
            </div>

            {/* Add button */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isOutOfStock || isAdding}
              className="flex h-11 w-full flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--blue)] text-sm font-semibold text-white shadow-[var(--shadow-sm)] transition hover:bg-[var(--blue-dark)] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[var(--surface-3)] disabled:text-[var(--ink-faint)] disabled:shadow-none"
            >
              {isAdding ? (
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
              ) : (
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
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              )}
              {isOutOfStock
                ? "ناموجود"
                : isAdding
                  ? "در حال افزودن..."
                  : "افزودن به سبد خرید"}
            </button>
          </div>

          {/* Feedback */}
          {feedback ? (
            <p
              className={`text-sm ${feedbackType === "success" ? "text-[var(--green-ink)]" : "text-[var(--red-ink)]"}`}
            >
              {feedback}
            </p>
          ) : null}
        </div>
      </div>

      <LoginDialog
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={addCurrentQuantity}
      />
    </div>
  );
}
