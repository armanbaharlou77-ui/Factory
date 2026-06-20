import Link from "next/link";
import { demoCategories, demoKpis, implementationSteps } from "@/lib/demo-data";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bg)]">
      {/* ── Navbar ── */}
      <nav className="border-b border-[var(--border)] bg-white shadow-[var(--shadow-sm)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--blue)]">
              <svg
                className="h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                />
              </svg>
            </div>
            <span className="text-sm font-bold text-[var(--ink)]">
              سامانه کارخانه
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--ink-2)] shadow-[var(--shadow-sm)] transition hover:border-[var(--blue)] hover:text-[var(--blue-ink)]"
            >
              پنل مدیریت
            </Link>
            <Link
              href="/shop"
              className="flex items-center gap-1.5 rounded-lg bg-[var(--blue)] px-3 py-1.5 text-xs font-semibold text-white shadow-[var(--shadow-sm)] transition hover:bg-[var(--blue-dark)]"
            >
              فروشگاه
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-[var(--border)] bg-white">
        {/* Background gradient blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[var(--blue-soft)] opacity-60 blur-3xl" />
          <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[var(--blue-mid)] opacity-30 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--blue-mid)] bg-[var(--blue-soft)] px-3 py-1 text-xs font-semibold text-[var(--blue-ink)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--blue)]" />
                پایان‌نامه مدیریت تولید و فروش
              </div>
              <h1 className="text-3xl font-bold leading-tight text-[var(--ink)] md:text-5xl">
                سامانه کارخانه
                <span className="block text-[var(--blue)]">داده‌محور</span>
              </h1>
              <p className="mt-5 text-base leading-8 text-[var(--ink-muted)] md:text-lg">
                این پروژه طوری طراحی شده که محصول داخل کد ثابت نباشد. مدیر سیستم
                می‌تواند دسته، ویژگی‌های محصول، تولید، موجودی و فروش را از
                دیتابیس تغییر دهد.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/admin"
                  className="flex h-11 items-center gap-2 rounded-xl bg-[var(--blue)] px-5 text-sm font-semibold text-white shadow-[var(--shadow)] transition hover:bg-[var(--blue-dark)]"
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
                      d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2v-4M9 21H5a2 2 0 01-2-2v-4m0 0h18"
                    />
                  </svg>
                  ورود به پنل مدیریت
                </Link>
                <Link
                  href="/shop"
                  className="flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-white px-5 text-sm font-semibold text-[var(--ink)] shadow-[var(--shadow-sm)] transition hover:border-[var(--blue)] hover:text-[var(--blue-ink)]"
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
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  مشاهده فروشگاه
                </Link>
              </div>
            </div>

            {/* KPI cards */}
            <div className="grid grid-cols-3 gap-3 lg:shrink-0">
              {demoKpis.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[var(--border)] bg-white p-4 text-center shadow-[var(--shadow)]"
                >
                  <p className=" text-2xl font-bold text-[var(--ink)]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Content ── */}
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
        {/* Dynamic product model */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[var(--ink)]">
                مدل داینامیک محصول
              </h2>
              <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
                هر دسته محصول ویژگی‌های مخصوص خودش را از دیتابیس می‌گیرد.
              </p>
            </div>
            <Link
              href="/api/categories"
              target="_blank"
              className="flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 text-xs font-semibold text-[var(--ink-2)] shadow-[var(--shadow-sm)] transition hover:border-[var(--blue)] hover:text-[var(--blue-ink)]"
            >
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
                  d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              تست API
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {demoCategories.map((category) => (
              <article
                key={category.name}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 transition hover:border-[var(--blue)] hover:bg-[var(--blue-soft)]"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 className="font-bold text-[var(--ink)]">
                    {category.name}
                  </h3>
                  <span className="rounded-lg border border-[var(--border)] bg-white px-2 py-0.5 text-xs text-[var(--ink-muted)]">
                    {category.products} محصول
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.attributes.map((attr) => (
                    <span
                      key={attr}
                      className="rounded-lg border border-[var(--border)] bg-white px-2.5 py-0.5 text-xs text-[var(--ink-2)] shadow-[var(--shadow-sm)]"
                    >
                      {attr}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Implementation steps */}
        <aside className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]">
          <h2 className="mb-4 text-lg font-bold text-[var(--ink)]">
            مسیر پیاده‌سازی
          </h2>
          <ol className="flex flex-col gap-3">
            {implementationSteps.map((step, idx) => (
              <li key={step.title} className="flex items-start gap-3">
                <span className=" mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-xs font-bold text-[var(--blue-ink)]">
                  {idx + 1}
                </span>
                <div>
                  <p className="font-semibold text-[var(--ink)] text-sm">
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-[var(--ink-muted)]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      {/* ── Backend info ── */}
      <div className="mx-auto max-w-7xl px-5 pb-10 lg:px-8">
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]">
          <h2 className="mb-4 text-lg font-bold text-[var(--ink)]">
            ساختار بک‌اند آماده شده
          </h2>
          <div className="grid gap-3 text-sm leading-7 text-[var(--ink-muted)] md:grid-cols-2">
            {[
              ["database/schema.sql", "جدول‌های اصلی Supabase را می‌سازد."],
              [
                "src/app/api",
                "APIهای اولیه برای دسته‌ها، محصولات، تولید و فروش.",
              ],
              ["src/lib/supabase-rest.js", "اتصال امن سمت سرور به دیتابیس."],
              [
                "docs/backend-roadmap.md",
                "دقیقاً می‌گوید بک‌اند را از کجا شروع کنی.",
              ],
            ].map(([file, desc]) => (
              <div key={file} className="flex items-start gap-2">
                <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--blue)]" />
                <p>
                  <code className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-1.5 py-0.5 text-xs text-[var(--ink)]">
                    {file}
                  </code>{" "}
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
