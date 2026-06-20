import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";

const modules = [
  {
    code: "CAT",
    href: "/admin/categories",
    title: "دسته‌ها و ویژگی‌ها",
    description:
      "تعریف دسته‌های محصول مثل کفش، پیرهن، موتور و فیلدهای داینامیک هرکدام.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
        />
      </svg>
    ),
    color: "blue",
  },
  {
    code: "PRD",
    href: "/admin/products",
    title: "محصولات",
    description:
      "ثبت محصول با فرم داینامیک بر اساس دسته انتخاب‌شده، همراه با عکس و قیمت.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
        />
      </svg>
    ),
    color: "green",
  },
  {
    code: "MFG",
    href: "/admin/production",
    title: "تولید",
    description:
      "ثبت batch تولید روزانه، مدیریت وضعیت تولید و افزایش موجودی انبار.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    color: "amber",
  },
  {
    code: "SAL",
    href: "/admin/sales",
    title: "فروش",
    description: "ثبت سفارش فروش، مدیریت اقلام فروخته‌شده و مشاهده درآمد کلی.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    color: "red",
  },
];

const colorMap = {
  blue: {
    bg: "bg-[var(--blue-soft)]",
    text: "text-[var(--blue)]",
    border: "group-hover:border-[var(--blue)]",
    dot: "bg-[var(--blue)]",
  },
  green: {
    bg: "bg-[var(--green-soft)]",
    text: "text-[var(--green)]",
    border: "group-hover:border-[var(--green)]",
    dot: "bg-[var(--green)]",
  },
  amber: {
    bg: "bg-[var(--amber-soft)]",
    text: "text-[var(--amber)]",
    border: "group-hover:border-[var(--amber)]",
    dot: "bg-[var(--amber)]",
  },
  red: {
    bg: "bg-[var(--red-soft)]",
    text: "text-[var(--red)]",
    border: "group-hover:border-[var(--red)]",
    dot: "bg-[var(--red)]",
  },
};

export default function AdminPage() {
  return (
    <AdminShell
      title="داشبورد مدیریت"
      description="نقطه شروع پنل مدیریت. هر بخش به APIهای بک‌اند وصل شده و آماده استفاده است."
    >
      {/* ── Welcome banner ── */}
      <div className="mb-6 flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow)]">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--blue)] shadow-[var(--shadow-sm)]">
          <svg
            className="h-6 w-6 text-white"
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
        <div>
          <h2 className="font-bold text-[var(--ink)]">سامانه مدیریت کارخانه</h2>
          <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
            از تولید تا فروش — همه چیز در یک پنل
          </p>
        </div>
        <Link
          href="/shop"
          className="me-0 ms-auto flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-sm font-medium text-[var(--ink-2)] shadow-[var(--shadow-sm)] transition hover:border-[var(--blue)] hover:text-[var(--blue-ink)]"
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

      {/* ── Module cards ── */}
      <div className="grid gap-4 md:grid-cols-2">
        {modules.map((mod) => {
          const c = colorMap[mod.color];
          return (
            <Link
              key={mod.href}
              href={mod.href}
              className={`group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] ${c.border}`}
            >
              {/* Code watermark */}
              <span className="  absolute left-4 top-4 text-[0.65rem] font-semibold tracking-widest text-[var(--border-strong)] transition group-hover:text-[var(--ink-faint)]">
                {mod.code}
              </span>

              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${c.bg} ${c.text}`}
                >
                  {mod.icon}
                </div>

                <div className="min-w-0">
                  <h2 className="font-bold text-[var(--ink)]">{mod.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-[var(--ink-muted)]">
                    {mod.description}
                  </p>
                </div>
              </div>

              {/* Arrow indicator */}
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-faint)] transition group-hover:text-[var(--ink-2)]">
                <span>ورود به بخش</span>
                <svg
                  className="h-3.5 w-3.5 rotate-180 transition group-hover:-translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ── Quick tips ── */}
      <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5">
        <h3 className="mb-3 text-sm font-bold text-[var(--ink)]">
          ترتیب پیشنهادی برای شروع
        </h3>
        <ol className="flex flex-col gap-2">
          {[
            "ابتدا دسته‌های محصول و ویژگی‌های آن‌ها را تعریف کن",
            "سپس محصولات را با فرم داینامیک ثبت کن",
            "batch تولید را برای افزایش موجودی وارد کن",
            "سفارش‌های فروش را در بخش فروش ثبت کن",
          ].map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-sm text-[var(--ink-muted)]"
            >
              <span className="  mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[0.65rem] font-bold text-[var(--blue-ink)]">
                {idx + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </AdminShell>
  );
}
