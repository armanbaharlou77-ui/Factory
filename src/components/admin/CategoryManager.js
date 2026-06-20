"use client";

import { useEffect, useMemo, useState } from "react";
import { deleteApi, readApi, writeApi } from "@/lib/client-api";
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
  Textarea,
} from "./FormControls";

const dataTypes = [
  { value: "text", label: "متن" },
  { value: "number", label: "عدد" },
  { value: "date", label: "تاریخ" },
  { value: "boolean", label: "بله/خیر" },
];

const dataTypeColors = {
  text: "default",
  number: "blue",
  date: "amber",
  boolean: "green",
};

const dataTypeLabels = {
  text: "متن",
  number: "عدد",
  date: "تاریخ",
  boolean: "بله/خیر",
};

export function CategoryManager() {
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    description: "",
  });
  const [attributeForm, setAttributeForm] = useState({
    name: "",
    data_type: "text",
    is_required: false,
  });
  const [status, setStatus] = useState("در حال دریافت اطلاعات...");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");

  const selectedCategory = useMemo(
    () => categories.find((c) => c.id === selectedCategoryId),
    [categories, selectedCategoryId],
  );

  async function loadCategories() {
    setError("");
    const payload = await readApi("/api/categories");
    setCategories(payload.data ?? []);
    setSelectedCategoryId((cur) => cur || payload.data?.[0]?.id || "");
    setStatus(
      payload.status === "not_configured"
        ? "Supabase هنوز تنظیم نشده است. بعد از ساخت .env.local داده‌ها اینجا نمایش داده می‌شوند."
        : "",
    );
  }

  useEffect(() => {
    const t = setTimeout(() => {
      loadCategories().catch((e) => {
        setError(e.message);
        setStatus("");
      });
    }, 0);
    return () => clearTimeout(t);
  }, []);

  async function createCategory(e) {
    e.preventDefault();
    setIsSaving(true);
    setError("");
    try {
      await writeApi("/api/categories", categoryForm);
      setCategoryForm({ name: "", description: "" });
      await loadCategories();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function createAttribute(e) {
    e.preventDefault();
    if (!selectedCategoryId) {
      setError("اول یک دسته انتخاب کن.");
      return;
    }
    setIsSaving(true);
    setError("");
    try {
      await writeApi(
        `/api/categories/${selectedCategoryId}/attributes`,
        attributeForm,
      );
      setAttributeForm({ name: "", data_type: "text", is_required: false });
      await loadCategories();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteCategory(category) {
    if (!window.confirm(`آیا از حذف دسته «${category.name}» مطمئن هستید؟`))
      return;
    setDeletingId(category.id);
    setError("");
    try {
      await deleteApi(`/api/categories/${category.id}`);
      if (selectedCategoryId === category.id) setSelectedCategoryId("");
      await loadCategories();
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId("");
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      {/* ── Left column: forms ── */}
      <div className="flex flex-col gap-5">
        {/* Create category */}
        <Panel
          title="ثبت دسته محصول"
          description="مثلاً کفش، پیرهن، موتور یا هر محصول دیگری که کارخانه تولید می‌کند."
        >
          <form onSubmit={createCategory} className="flex flex-col gap-4">
            <Field label="نام دسته">
              <Input
                value={categoryForm.name}
                onChange={(e) =>
                  setCategoryForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="مثلاً کفش"
                required
              />
            </Field>
            <Field label="توضیحات">
              <Textarea
                value={categoryForm.description}
                onChange={(e) =>
                  setCategoryForm((f) => ({
                    ...f,
                    description: e.target.value,
                  }))
                }
                placeholder="توضیح کوتاه برای مدیر سیستم"
              />
            </Field>
            <Button type="submit" disabled={isSaving}>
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
                "ثبت دسته"
              )}
            </Button>
          </form>
        </Panel>

        {/* Create attribute */}
        <Panel
          title="ثبت ویژگی برای دسته"
          description="فرم محصولات از همین ویژگی‌ها ساخته می‌شود."
        >
          <form onSubmit={createAttribute} className="flex flex-col gap-4">
            <Field label="دسته">
              <Select
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value)}
              >
                <option value="">انتخاب دسته</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="نام ویژگی">
              <Input
                value={attributeForm.name}
                onChange={(e) =>
                  setAttributeForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="مثلاً سایز"
                required
              />
            </Field>
            <Field label="نوع داده">
              <Select
                value={attributeForm.data_type}
                onChange={(e) =>
                  setAttributeForm((f) => ({ ...f, data_type: e.target.value }))
                }
              >
                {dataTypes.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </Select>
            </Field>
            <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-sm text-[var(--ink-2)] transition hover:border-[var(--blue)] hover:bg-[var(--blue-soft)]">
              <input
                type="checkbox"
                checked={attributeForm.is_required}
                onChange={(e) =>
                  setAttributeForm((f) => ({
                    ...f,
                    is_required: e.target.checked,
                  }))
                }
                className="h-4 w-4 accent-[var(--blue)] rounded"
              />
              <span>این ویژگی اجباری باشد</span>
            </label>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "در حال ثبت..." : "ثبت ویژگی"}
            </Button>
          </form>
        </Panel>
      </div>

      {/* ── Right column: list ── */}
      <Panel
        title="لیست دسته‌ها"
        description="برای ثبت ویژگی روی یک دسته کلیک کن تا انتخاب شود."
      >
        <div className="flex flex-col gap-3">
          {status ? <Notice>{status}</Notice> : null}
          {error ? <Notice type="error">{error}</Notice> : null}

          {categories.length === 0 ? (
            <EmptyState>هنوز دسته‌ای ثبت نشده است.</EmptyState>
          ) : (
            categories.map((category) => {
              const isSelected = category.id === selectedCategoryId;
              const attrs = category.attribute_definitions ?? [];
              return (
                <article
                  key={category.id}
                  onClick={() => setSelectedCategoryId(category.id)}
                  className={`cursor-pointer rounded-xl border p-4 transition-all ${
                    isSelected
                      ? "border-[var(--blue)] bg-[var(--blue-soft)] shadow-[var(--shadow-sm)]"
                      : "border-[var(--border)] bg-white hover:border-[var(--blue)] hover:shadow-[var(--shadow-sm)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {isSelected && (
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--blue)]">
                          <svg
                            className="h-3 w-3 text-white"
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
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-[var(--ink)]">
                          {category.name}
                        </h3>
                        {category.description ? (
                          <p className="mt-0.5 truncate text-xs text-[var(--ink-muted)]">
                            {category.description}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <IconButton
                      tone="danger"
                      disabled={deletingId === category.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteCategory(category);
                      }}
                    >
                      {deletingId === category.id ? (
                        "..."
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

                  {attrs.length > 0 ? (
                    <div className="mt-3">
                      <Divider label="ویژگی‌ها" />
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {attrs.map((attr) => (
                          <span
                            key={attr.id}
                            className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-white px-2 py-0.5 text-xs text-[var(--ink-2)]"
                          >
                            <span>{attr.name}</span>
                            <Badge
                              variant={
                                dataTypeColors[attr.data_type] ?? "default"
                              }
                            >
                              {dataTypeLabels[attr.data_type] ?? attr.data_type}
                            </Badge>
                            {attr.is_required ? (
                              <span className="text-[var(--red)] text-[10px]">
                                *
                              </span>
                            ) : null}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-[var(--ink-faint)]">
                      هنوز ویژگی‌ای ندارد
                    </p>
                  )}
                </article>
              );
            })
          )}
        </div>
      </Panel>
    </div>
  );
}
