"use client";

const sortOptions = [
  { value: "newest", label: "جدیدترین" },
  { value: "price_asc", label: "ارزان‌ترین" },
  { value: "price_desc", label: "گران‌ترین" },
  { value: "name_asc", label: "نام (الفبا)" },
];

export function ProductFilters({
  categories,
  searchTerm,
  onSearchChange,
  categoryId,
  onCategoryChange,
  sort,
  onSortChange,
  inStockOnly,
  onInStockOnlyChange,
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-white px-3 py-2.5 shadow-[var(--shadow-sm)]">
      {/* ── Search ── flex-1 so it takes leftover space */}
      <div className="relative min-w-0 flex-1 basis-40">
        <svg
          className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-faint)]"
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
        </svg>
        <input
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="جست‌وجو..."
          className="h-8 w-full rounded-lg border border-[var(--border)] bg-[var(--surface-2)] pr-8 pl-7 text-xs outline-none transition placeholder:text-[var(--ink-faint)] focus:border-[var(--blue)] focus:bg-white focus:ring-2 focus:ring-[var(--blue-soft)]"
        />
        {searchTerm ? (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-[var(--ink-faint)] transition hover:text-[var(--ink)]"
          >
            <svg
              className="h-3 w-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        ) : null}
      </div>

      {/* ── Divider ── */}
      <div className="hidden h-5 w-px bg-[var(--border)] sm:block" />

      {/* ── Category select ── */}
      <select
        value={categoryId}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="h-8 cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 text-xs text-[var(--ink)] outline-none transition hover:border-[var(--border-strong)] focus:border-[var(--blue)] focus:bg-white focus:ring-2 focus:ring-[var(--blue-soft)]"
      >
        <option value="">همه دسته‌ها</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {/* ── Sort select ── */}
      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="h-8 cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 text-xs text-[var(--ink)] outline-none transition hover:border-[var(--border-strong)] focus:border-[var(--blue)] focus:bg-white focus:ring-2 focus:ring-[var(--blue-soft)]"
      >
        {sortOptions.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      {/* ── Divider ── */}
      <div className="hidden h-5 w-px bg-[var(--border)] sm:block" />

      {/* ── In-stock toggle ── */}
      <label
        className={`flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap transition ${
          inStockOnly
            ? "border-[var(--green)] bg-[var(--green-soft)] text-[var(--green-ink)]"
            : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--ink-muted)] hover:border-[var(--border-strong)]"
        }`}
      >
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStockOnlyChange(e.target.checked)}
          className="h-3 w-3 rounded accent-[var(--green)]"
        />
        فقط موجود
      </label>
    </div>
  );
}
