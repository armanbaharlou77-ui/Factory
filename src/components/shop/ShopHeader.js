"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartContext";
import { LoginDialog } from "./LoginDialog";

export function ShopHeader() {
  const { itemCount, customer } = useCart();
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-white/95 shadow-[var(--shadow-sm)] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
          {/* ── Brand ── */}
          <Link href="/shop" className="group flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--blue)] shadow-[var(--shadow-sm)] transition group-hover:bg-[var(--blue-dark)]">
              <svg
                className="h-5 w-5 text-white"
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
              <p className="text-sm font-medium leading-none text-[var(--ink-muted)]">
                مستقیم از خط تولید
              </p>
              <p className="text-xl font-bold leading-tight text-[var(--ink)]">
                فروشگاه کارخانه
              </p>
            </div>
          </Link>

          {/* ── Right actions ── */}
          <div className="flex items-center gap-2">
            {customer ? (
              <div className="hidden items-center gap-2 sm:flex">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--blue-soft)] text-xs font-bold text-[var(--blue-ink)]">
                  {customer.name.slice(0, 1)}
                </div>
                <span className="text-sm text-[var(--ink-muted)]">
                  سلام، {customer.name.split(" ")[0]}
                </span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setLoginOpen(true)}
                className="hidden items-center gap-1.5 rounded-lg border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--ink-2)] shadow-[var(--shadow-sm)] transition hover:border-[var(--blue)] hover:text-[var(--blue-ink)] sm:inline-flex"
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
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                ورود
              </button>
            )}

            <Link
              href="/shop/cart"
              className="relative flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] bg-white px-4 text-sm font-semibold text-[var(--ink)] shadow-[var(--shadow-sm)] transition hover:border-[var(--blue)] hover:text-[var(--blue-ink)] hover:shadow-[var(--shadow)]"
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
              <span className="hidden sm:inline">سبد خرید</span>
              {itemCount > 0 ? (
                <span className="font-tag flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--red)] px-1 text-[0.65rem] font-bold text-white shadow-sm">
                  {itemCount}
                </span>
              ) : null}
            </Link>
          </div>
        </div>
      </header>

      <LoginDialog open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
