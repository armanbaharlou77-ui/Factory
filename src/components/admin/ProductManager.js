"use client";

import { useEffect, useMemo, useState } from "react";
import { deleteApi, readApi, uploadApi, writeApi } from "@/lib/client-api";
import { formatPrice, discountedPrice } from "@/lib/format";
import {
  Badge,
  Button,
  Divider,
  EmptyState,
  Field,
  IconButton,
  Input,
  Notice,
  Panel,
  Select,
  StampTag,
  Textarea,
} from "./FormControls";

const emptyForm = {
  category_id: "",
  name: "",
  code: "",
  description: "",
  base_price: "",
  stock: "",
  discount_percent: "",
  image_url: "",
  attributes: {},
};

export function ProductManager() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("در حال دریافت اطلاعات...");
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategoryId, setFilterCategoryId] = useState("");

  const selectedCategory = useMemo(
    () => categories.find((c) => c.id === form.category_id),
    [categories, form.category_id],
  );

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        !filterCategoryId || p.category_id === filterCategoryId;
      const matchesSearch =
        !searchTerm ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.code.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, filterCategoryId, searchTerm]);

  async function loadData() {
    const [catPayload, prodPayload] = await Promise.all([
      readApi("/api/categories"),
      readApi("/api/products"),
    ]);
    setCategories(catPayload.data ?? []);
    setProducts(prodPayload.data ?? []);
    setForm((cur) => ({
      ...cur,
      category_id: cur.category_id || catPayload.data?.[0]?.id || "",
    }));
    setStatus(
      catPayload.status === "not_configured"
        ? "Supabase هنوز تنظیم نشده است. بعد از اتصال دیتابیس، محصولات اینجا ثبت می‌شوند."
        : "",
    );
  }

  useEffect(() => {
    const t = setTimeout(() => {
      loadData().catch((e) => {
        setError(e.message);
        setStatus("");
      });
    }, 0);
    return () => clearTimeout(t);
  }, []);

  function updateAttribute(attrId, value) {
    setForm((cur) => ({
      ...cur,
      attributes: { ...cur.attributes, [attrId]: value },
    }));
  }

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setIsUploadingImage(true);
    setError("");
    try {
      const payload = await uploadApi("/api/uploads", file);
      setForm((cur) => ({ ...cur, image_url: payload.data.url }));
    } catch (e) {
      setError(e.message);
    } finally {
      setIsUploadingImage(false);
    }
  }

  async function createProduct(event) {
    event.preventDefault();
    setIsSaving(true);
    setError("");
    try {
      await writeApi("/api/products", {
        ...form,
        base_price: Number(form.base_price || 0),
        stock: Number(form.stock || 0),
        discount_percent: Number(form.discount_percent || 0),
      });
      setForm({ ...emptyForm, category_id: categories[0]?.id || "" });
      await loadData();
    } catch (e) {
      setError(e.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteProduct(product) {
    if (!window.confirm(`آیا از حذف محصول «${product.name}» مطمئن هستید؟`))
      return;
    setDeletingId(product.id);
    setError("");
    try {
      await deleteApi(`/api/products/${product.id}`);
      await loadData();
    } catch (e) {
      setError(e.message);
    } finally {
      setDeletingId("");
    }
  }

  const dynamicAttrs = selectedCategory?.attribute_definitions ?? [];

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      {/* ── Form panel ── */}
      <Panel
        title="ثبت محصول جدید"
        description="بعد از انتخاب دسته، فیلدهای داینامیک همان دسته نمایش داده می‌شود."
      >
        <form onSubmit={createProduct} className="flex flex-col gap-5">
          {status ? <Notice type="info">{status}</Notice> : null}
          {error ? <Notice type="error">{error}</Notice> : null}

          {/* Category */}
          <Field label="دسته محصول">
            <Select
              value={form.category_id}
              onChange={(e) =>
                setForm((cur) => ({
                  ...cur,
                  category_id: e.target.value,
                  attributes: {},
                }))
              }
              required
            >
              <option value="">انتخاب دسته</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </Field>

          {/* Name + Code */}
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="نام محصول">
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((cur) => ({ ...cur, name: e.target.value }))
                }
                placeholder="مثلاً کفش مدل A"
                required
              />
            </Field>
            <Field label="کد محصول" hint="شناسه یکتا برای انبار">
              <Input
                value={form.code}
                onChange={(e) =>
                  setForm((cur) => ({ ...cur, code: e.target.value }))
                }
                placeholder="SH-001"
                required
              />
            </Field>
          </div>

          {/* Description */}
          <Field label="توضیحات محصول" hint="جزئیات، مواد، یا نکات فروش">
            <Textarea
              value={form.description}
              onChange={(e) =>
                setForm((cur) => ({ ...cur, description: e.target.value }))
              }
              placeholder="مثلاً چرم طبیعی، تولید داخل، گارانتی ۶ ماهه"
            />
          </Field>

          {/* Pricing section */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
            <p className="mb-3 text-xs font-semibold text-[var(--ink-muted)]">
              قیمت‌گذاری
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="قیمت پایه (تومان)">
                <Input
                  type="number"
                  value={form.base_price}
                  onChange={(e) =>
                    setForm((cur) => ({ ...cur, base_price: e.target.value }))
                  }
                  min="0"
                  placeholder="0"
                />
              </Field>
              <Field label="موجودی اولیه">
                <Input
                  type="number"
                  value={form.stock}
                  onChange={(e) =>
                    setForm((cur) => ({ ...cur, stock: e.target.value }))
                  }
                  min="0"
                  placeholder="0"
                />
              </Field>
              <Field label="درصد تخفیف">
                <Input
                  type="number"
                  value={form.discount_percent}
                  onChange={(e) =>
                    setForm((cur) => ({
                      ...cur,
                      discount_percent: e.target.value,
                    }))
                  }
                  placeholder="۰"
                  min="0"
                  max="100"
                />
              </Field>
            </div>

            {form.base_price && Number(form.discount_percent) > 0 ? (
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-blue-200 bg-[var(--blue-soft)] px-3 py-2">
                <svg
                  className="h-4 w-4 text-[var(--blue)]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                  />
                </svg>
                <p className="text-xs text-[var(--blue-ink)]">
                  قیمت نهایی پس از تخفیف:{" "}
                  <span className="  font-bold">
                    {formatPrice(
                      discountedPrice(form.base_price, form.discount_percent),
                    )}
                  </span>{" "}
                  تومان
                </p>
              </div>
            ) : null}
          </div>

          {/* Image upload */}
          <Field label="عکس محصول">
            <div className="relative">
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleImageUpload}
                disabled={isUploadingImage}
                className="block w-full rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--ink-muted)] transition hover:border-[var(--blue)] hover:bg-[var(--blue-soft)] file:ml-3 file:rounded-md file:border-0 file:bg-[var(--blue-soft)] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[var(--blue-ink)] hover:file:bg-[var(--blue)] hover:file:text-white disabled:opacity-50"
              />
            </div>
            {isUploadingImage ? (
              <div className="mt-2 flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                <svg
                  className="h-3.5 w-3.5 animate-spin text-[var(--blue)]"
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
                در حال آپلود عکس...
              </div>
            ) : null}
            {form.image_url ? (
              <div className="mt-2 flex items-center gap-3 rounded-xl border border-[var(--border)] bg-white p-3 shadow-[var(--shadow-sm)]">
                <img
                  src={form.image_url}
                  alt="پیش‌نمایش محصول"
                  className="h-14 w-14 rounded-lg border border-[var(--border)] object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-[var(--green-ink)]">
                    ✓ عکس آپلود شد
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((cur) => ({ ...cur, image_url: "" }))
                    }
                    className="mt-0.5 text-xs text-[var(--red)] hover:underline"
                  >
                    حذف عکس
                  </button>
                </div>
              </div>
            ) : null}
          </Field>

          {/* Dynamic attributes */}
          {dynamicAttrs.length > 0 ? (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <p className="mb-3 text-xs font-semibold text-[var(--ink-muted)]">
                ویژگی‌های {selectedCategory.name}
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {dynamicAttrs.map((attr) => (
                  <Field key={attr.id} label={attr.name}>
                    <Input
                      type={attr.data_type === "number" ? "number" : "text"}
                      value={form.attributes[attr.id] ?? ""}
                      onChange={(e) => updateAttribute(attr.id, e.target.value)}
                      required={attr.is_required}
                    />
                  </Field>
                ))}
              </div>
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
              "ثبت محصول"
            )}
          </Button>
        </form>
      </Panel>

      {/* ── Products list panel ── */}
      <Panel
        title="لیست محصولات"
        description="جست‌وجو و فیلتر بر اساس دسته برای پیدا کردن سریع محصول."
      >
        {/* Filters */}
        <div className="mb-4 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
          <div className="relative">
            {/* <svg
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-faint)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg> */}
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="جست‌وجو با نام یا کد..."
              className="pr-9"
            />
          </div>
          <Select
            value={filterCategoryId}
            onChange={(e) => setFilterCategoryId(e.target.value)}
          >
            <option value="">همه دسته‌ها</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </div>

        {filteredProducts.length === 0 ? (
          <EmptyState>
            {products.length === 0
              ? "هنوز محصولی ثبت نشده است."
              : "محصولی با این جست‌وجو پیدا نشد."}
          </EmptyState>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredProducts.map((product) => {
              const hasDiscount = Number(product.discount_percent) > 0;
              const isDeleting = deletingId === product.id;
              const isOutOfStock = Number(product.stock) <= 0;

              return (
                <article
                  key={product.id}
                  className="flex gap-4 rounded-xl border border-[var(--border)] bg-white p-4 shadow-[var(--shadow-sm)] transition hover:border-[var(--blue)] hover:shadow-[var(--shadow)]"
                >
                  {/* Thumbnail */}
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-20 w-20 shrink-0 rounded-lg border border-[var(--border)] object-cover"
                    />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--surface-2)] text-[0.6rem] text-[var(--ink-faint)]">
                      بدون عکس
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex flex-1 flex-col gap-2 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-[var(--ink)]">
                          {product.name}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <StampTag>{product.code}</StampTag>
                          {product.categories?.name ? (
                            <Badge variant="blue">
                              {product.categories.name}
                            </Badge>
                          ) : null}
                          {isOutOfStock ? (
                            <Badge variant="red">ناموجود</Badge>
                          ) : (
                            <Badge variant="green">
                              موجود: {product.stock}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <IconButton
                        tone="danger"
                        disabled={isDeleting}
                        onClick={() => deleteProduct(product)}
                      >
                        {isDeleting ? (
                          <svg
                            className="h-3.5 w-3.5 animate-spin"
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
                            className="h-3.5 w-3.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        )}
                        حذف
                      </IconButton>
                    </div>

                    {product.description ? (
                      <p className="line-clamp-1 text-xs leading-5 text-[var(--ink-muted)]">
                        {product.description}
                      </p>
                    ) : null}

                    <Divider />

                    {/* Price row */}
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      {hasDiscount ? (
                        <>
                          <span className="  text-xs text-[var(--ink-faint)] line-through">
                            {formatPrice(product.base_price)}
                          </span>
                          <span className="  font-bold text-[var(--blue-ink)]">
                            {formatPrice(
                              discountedPrice(
                                product.base_price,
                                product.discount_percent,
                              ),
                            )}{" "}
                            تومان
                          </span>
                          <Badge variant="red">
                            {product.discount_percent}% تخفیف
                          </Badge>
                        </>
                      ) : (
                        <span className="  font-bold text-[var(--ink)]">
                          {formatPrice(product.base_price)} تومان
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Panel>
    </div>
  );
}
