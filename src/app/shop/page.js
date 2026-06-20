"use client";

import { useEffect, useMemo, useState } from "react";
import { readApi } from "@/lib/client-api";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductFilters } from "@/components/shop/ProductFilters";

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [sort, setSort] = useState("newest");
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    Promise.all([readApi("/api/products"), readApi("/api/categories")])
      .then(([prodPayload, catPayload]) => {
        setProducts(prodPayload.data ?? []);
        setCategories(catPayload.data ?? []);
      })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, []);

  const visibleProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchesSearch =
        !searchTerm ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !categoryId || p.category_id === categoryId;
      const matchesStock = !inStockOnly || Number(p.stock) > 0;
      return matchesSearch && matchesCategory && matchesStock;
    });

    list = [...list].sort((a, b) => {
      if (sort === "price_asc") return a.base_price - b.base_price;
      if (sort === "price_desc") return b.base_price - a.base_price;
      if (sort === "name_asc") return a.name.localeCompare(b.name, "fa");
      return new Date(b.created_at) - new Date(a.created_at);
    });

    return list;
  }, [products, searchTerm, categoryId, sort, inStockOnly]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
      {/* ── Hero banner ── */}
      <section className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-l from-[var(--blue)] to-[var(--blue-deeper)] px-8 py-10 text-white shadow-[var(--shadow-lg)]">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/5" />
          <div className="absolute -bottom-8 left-20 h-32 w-32 rounded-full bg-white/5" />
          <div className="absolute left-1/3 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-white/[0.03]" />
        </div>

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--green)] shadow-[0_0_6px_var(--green)]" />
              محصولات کارخانه
            </div>
            <h1 className="text-2xl font-bold leading-snug md:text-3xl">
              از خط تولید مستقیم به دست شما
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-7 text-white/75">
              موجودی و قیمت همه محصولات لحظه‌ای است و مستقیماً از پنل مدیریت
              کارخانه به‌روزرسانی می‌شود.
            </p>
          </div>

          {/* Stats */}
          <div className="flex shrink-0 gap-3">
            <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-center backdrop-blur-sm">
              <p className="  text-2xl font-bold leading-none">
                {products.length}
              </p>
              <p className="mt-1 text-[0.65rem] text-white/70">محصول</p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-center backdrop-blur-sm">
              <p className="  text-2xl font-bold leading-none">
                {categories.length}
              </p>
              <p className="mt-1 text-[0.65rem] text-white/70">دسته</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Filters ── */}
      <div className="mb-6">
        <ProductFilters
          categories={categories}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          categoryId={categoryId}
          onCategoryChange={setCategoryId}
          sort={sort}
          onSortChange={setSort}
          inStockOnly={inStockOnly}
          onInStockOnlyChange={setInStockOnly}
        />
      </div>

      {/* Results count */}
      {!isLoading && !error && (
        <p className="mb-4 text-sm text-[var(--ink-muted)]">
          {visibleProducts.length === products.length
            ? `${products.length} محصول`
            : `${visibleProducts.length} از ${products.length} محصول`}
        </p>
      )}

      {/* ── Error ── */}
      {error ? (
        <div className="rounded-2xl border border-red-200 bg-[var(--red-soft)] px-5 py-4 text-sm text-[var(--red-ink)]">
          <span className="font-semibold">خطا: </span>
          {error}
        </div>
      ) : null}

      {/* ── Loading skeleton ── */}
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[var(--shadow)]"
            >
              <div className="aspect-square animate-pulse bg-[var(--surface-3)]" />
              <div className="flex flex-col gap-2 p-4">
                <div className="h-3 w-1/2 animate-pulse rounded-full bg-[var(--surface-3)]" />
                <div className="h-4 w-3/4 animate-pulse rounded-full bg-[var(--surface-3)]" />
                <div className="mt-1 h-9 animate-pulse rounded-xl bg-[var(--surface-3)]" />
              </div>
            </div>
          ))}
        </div>
      ) : visibleProducts.length === 0 ? (
        /* ── Empty state ── */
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
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <p className="font-semibold text-[var(--ink)]">محصولی پیدا نشد</p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            فیلتر یا جست‌وجو را تغییر بده.
          </p>
          {searchTerm || categoryId || inStockOnly ? (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setCategoryId("");
                setInStockOnly(false);
              }}
              className="mt-4 rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-[var(--ink-2)] shadow-[var(--shadow-sm)] transition hover:border-[var(--blue)] hover:text-[var(--blue-ink)]"
            >
              پاک کردن فیلترها
            </button>
          ) : null}
        </div>
      ) : (
        /* ── Product grid ── */
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
