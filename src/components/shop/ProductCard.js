"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartContext";
import { LoginDialog } from "./LoginDialog";
import { formatPrice, discountedPrice } from "@/lib/format";

export function ProductCard({ product }) {
  const { customer, addToCart } = useCart();
  const [loginOpen, setLoginOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [feedback, setFeedback] = useState("");

  const isOutOfStock = Number(product.stock) <= 0;
  const hasDiscount = Number(product.discount_percent) > 0;
  const finalPrice = discountedPrice(
    product.base_price,
    product.discount_percent,
  );

  async function addOne() {
    setIsAdding(true);
    setFeedback("");
    try {
      await addToCart(product.id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (e) {
      setFeedback(e.message);
    } finally {
      setIsAdding(false);
    }
  }

  async function handleAddToCart(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!customer) {
      setLoginOpen(true);
      return;
    }
    await addOne();
  }

  return (
    <article
      className="
    group
    relative
    flex
    flex-col
    overflow-hidden
    rounded-3xl
    border
    border-slate-200
    bg-white
    transition-all
    duration-500
    hover:-translate-y-2
    hover:border-blue-200
    hover:shadow-[0_20px_40px_rgba(37,99,235,0.15)]
  "
    >
      {/* Decorative Blur */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />
        <div className="absolute -left-20 -bottom-20 h-40 w-40 rounded-full bg-blue-50 blur-3xl" />
      </div>

      {/* Image Section */}
      <Link
        href={`/shop/${product.id}`}
        className="relative block shrink-0 overflow-hidden"
      >
        <div className="relative h-60 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="
            h-full
            w-full
            object-cover
            transition-all
            duration-700
            group-hover:scale-110
          "
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
              <svg
                className="h-12 w-12 opacity-40"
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

              <span className="text-xs">بدون تصویر</span>
            </div>
          )}

          {/* Discount */}
          {hasDiscount && !isOutOfStock && (
            <span
              className="
            absolute
            right-3
            top-3
            rounded-full
            bg-gradient-to-r
            from-red-500
            to-red-600
            px-3
            py-1
            text-sm
            font-black
            text-white
            shadow-lg
          "
            >
              %{product.discount_percent}
            </span>
          )}

          {/* Out Of Stock */}
          {isOutOfStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/75 backdrop-blur-sm">
              <span className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-lg">
                ناموجود
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Body */}
      <div className="relative flex flex-1 flex-col p-3">
        <Link href={`/shop/${product.id}`} className="flex-1">
          {/* Product Code */}

          {/* Product Name */}
          <h3
            className="
          line-clamp-2
          text-xl
          font-extrabold
          leading-7
          text-slate-900
          transition-colors
          group-hover:text-blue-700
        "
          >
            {product.name}
          </h3>

          <h2 className="text-sm font-medium text-slate-500 my-5">
            {product.description}
          </h2>

          {/* Category */}
          {product.categories?.name && (
            <div className="mt-2">
              <span
                className="
              inline-flex
              items-center
              rounded-full
              bg-blue-50
              px-3
              py-1
              text-[11px]
              font-semibold
              text-blue-700
            "
              >
                {product.categories.name}
              </span>
            </div>
          )}
        </Link>

        {/* Divider */}
        <div className="my-2 border-t border-slate-100" />

        {/* Stock Status */}
        <div className="mb-1 flex items-center gap-2">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isOutOfStock ? "bg-red-500" : "bg-green-500"
            }`}
          />

          <span
            className={`text-xs font-medium ${
              isOutOfStock ? "text-red-600" : "text-slate-600"
            }`}
          >
            {isOutOfStock ? "ناموجود" : "موجود در انبار"}
          </span>
        </div>

        {/* Price */}
        <div className="mb-3 flex flex-col items-end justify-between">
          {hasDiscount && (
            <div className="mb-1 text-base text-slate-400 line-through">
              {formatPrice(product.base_price)}
            </div>
          )}

          <div className="flex items-end gap-2 ">
            <span className="text-xl font-black text-slate-900">
              {formatPrice(finalPrice)}
            </span>

            <span className="mb-1 text-xs text-slate-500">تومان</span>
          </div>
        </div>

        {/* Add To Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock || isAdding}
          className={`
        h-12
        w-full
        rounded-2xl
        font-bold
        transition-all
        duration-300
        active:scale-95
        disabled:cursor-not-allowed
        ${
          added
            ? "bg-green-600 text-white shadow-lg"
            : isOutOfStock
              ? "bg-slate-100 text-slate-400"
              : `
                bg-gradient-to-r
                from-blue-600
                to-blue-700
                text-white
                shadow-lg
                shadow-blue-200
                hover:-translate-y-0.5
                hover:shadow-xl
                hover:shadow-blue-300
              `
        }
      `}
        >
          {isOutOfStock ? (
            "ناموجود"
          ) : isAdding ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="h-4 w-4 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="opacity-25"
                />

                <path
                  fill="currentColor"
                  className="opacity-75"
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
              در حال افزودن...
            </span>
          ) : added ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              اضافه شد
            </span>
          ) : (
            "افزودن به سبد خرید"
          )}
        </button>

        {feedback && (
          <p className="mt-2 text-center text-xs text-red-500">{feedback}</p>
        )}
      </div>

      <LoginDialog
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={addOne}
      />
    </article>
  );
}
