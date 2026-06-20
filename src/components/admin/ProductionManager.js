"use client";

import { useEffect, useState } from "react";
import { readApi, writeApi } from "@/lib/client-api";
import {
  Badge,
  Button,
  EmptyState,
  Field,
  Input,
  Notice,
  Panel,
  Select,
  Textarea,
} from "./FormControls";

const statusConfig = {
  planned: { label: "برنامه‌ریزی شده", variant: "default" },
  in_progress: { label: "در حال تولید", variant: "amber" },
  completed: { label: "تکمیل شده", variant: "green" },
  rejected: { label: "مرجوع / معیوب", variant: "red" },
};

function StatusBadge({ status }) {
  const cfg = statusConfig[status] ?? { label: status, variant: "default" };
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>;
}

export function ProductionManager() {
  const [products, setProducts] = useState([]);
  const [batches, setBatches] = useState([]);
  const [form, setForm] = useState({
    product_id: "",
    quantity: "",
    status: "completed",
    note: "",
  });
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function loadData() {
    const [prodPayload, batchPayload] = await Promise.all([
      readApi("/api/products"),
      readApi("/api/production-batches"),
    ]);
    setProducts(prodPayload.data ?? []);
    setBatches(batchPayload.data ?? []);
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

  async function createBatch(e) {
    e.preventDefault();
    setIsSaving(true);
    setError("");
    try {
      await writeApi("/api/production-batches", {
        ...form,
        quantity: Number(form.quantity),
      });
      setForm({
        product_id: products[0]?.id || "",
        quantity: "",
        status: "completed",
        note: "",
      });
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      {/* ── Form ── */}
      <Panel
        title="ثبت تولید"
        description="هر رکورد تولید به یک محصول وصل می‌شود و موجودی را افزایش می‌دهد."
      >
        <form onSubmit={createBatch} className="flex flex-col gap-4">
          {error ? <Notice type="error">{error}</Notice> : null}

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

          <Field label="تعداد تولید شده">
            <Input
              type="number"
              min="1"
              value={form.quantity}
              onChange={(e) =>
                setForm((cur) => ({ ...cur, quantity: e.target.value }))
              }
              placeholder="مثلاً ۵۰"
              required
            />
          </Field>

          <Field label="وضعیت تولید">
            <Select
              value={form.status}
              onChange={(e) =>
                setForm((cur) => ({ ...cur, status: e.target.value }))
              }
            >
              {Object.entries(statusConfig).map(([val, cfg]) => (
                <option key={val} value={val}>
                  {cfg.label}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="یادداشت">
            <Textarea
              value={form.note}
              onChange={(e) =>
                setForm((cur) => ({ ...cur, note: e.target.value }))
              }
              placeholder="توضیح اختیاری برای این batch..."
            />
          </Field>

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
              "ثبت تولید"
            )}
          </Button>
        </form>
      </Panel>

      {/* ── Batches list ── */}
      <Panel
        title="سوابق تولید"
        description="لیست batch‌های تولیدی ثبت‌شده در کارخانه."
      >
        {batches.length === 0 ? (
          <EmptyState>هنوز تولیدی ثبت نشده است.</EmptyState>
        ) : (
          <div className="flex flex-col gap-3">
            {batches.map((batch) => (
              <article
                key={batch.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-[var(--border)] bg-white p-4 shadow-[var(--shadow-sm)] transition hover:border-[var(--blue)] hover:shadow-[var(--shadow)]"
              >
                <div className="flex items-start gap-3 min-w-0">
                  {/* Status indicator dot */}
                  <div
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                      batch.status === "completed"
                        ? "bg-[var(--green)]"
                        : batch.status === "in_progress"
                          ? "bg-[var(--amber)]"
                          : batch.status === "rejected"
                            ? "bg-[var(--red)]"
                            : "bg-[var(--border-strong)]"
                    }`}
                  />
                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-[var(--ink)]">
                      {batch.products?.name || "محصول حذف شده"}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                      {batch.note || "بدون یادداشت"}
                    </p>
                    <div className="mt-2">
                      <StatusBadge status={batch.status} />
                    </div>
                  </div>
                </div>

                {/* Quantity chip */}
                <div className="shrink-0 rounded-xl border border-[var(--blue-mid)] bg-[var(--blue-soft)] px-3 py-2 text-center">
                  <p className="  text-lg font-bold leading-none text-[var(--blue-ink)]">
                    {batch.quantity}
                  </p>
                  <p className="mt-0.5 text-[0.65rem] text-[var(--blue-ink)]/70">
                    عدد
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
