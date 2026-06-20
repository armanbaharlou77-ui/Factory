"use client";

import { useState } from "react";
import { useCart } from "./CartContext";

export function LoginDialog({ open, onClose, onSuccess }) {
  const { login } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  if (!open) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSaving(true);
    setError("");
    try {
      await login(name.trim(), phone.trim());
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 backdrop-blur-sm sm:items-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Sheet */}
      <div className="w-full max-w-sm animate-slide-down rounded-2xl border border-[var(--border)] bg-white shadow-[var(--shadow-lg)]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-6 py-5">
          <div className="">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--blue-soft)]">
              <svg
                className="h-5 w-5 text-[var(--blue)]"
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
            </div>
            <h2 className="text-xl font-bold text-[var(--ink)]">ورود</h2>
            <p className="mt-0.5 text-sm leading-5 text-[var(--ink-muted)]">
              فقط نام و شماره موبایل کافیه — بدون رمز عبور
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--ink-faint)] transition hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6">
          {error ? (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-[var(--red-soft)] px-3 py-2.5 text-sm text-[var(--red-ink)]">
              <svg
                className="mt-0.5 h-4 w-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              {error}
            </div>
          ) : null}

          <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--ink-2)]">
            <span>نام و نام خانوادگی</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="مثلاً علی رضایی"
              className="h-10 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 text-sm text-[var(--ink)] outline-none transition placeholder:text-[var(--ink-faint)] focus:border-[var(--blue)] focus:bg-white focus:ring-3 focus:ring-[var(--blue-soft)]"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--ink-2)]">
            <span>شماره موبایل</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              type="tel"
              inputMode="numeric"
              placeholder="09xxxxxxxxx"
              className="  h-10 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 text-sm text-[var(--ink)] outline-none transition placeholder:text-[var(--ink-faint)] focus:border-[var(--blue)] focus:bg-white focus:ring-3 focus:ring-[var(--blue-soft)]"
            />
          </label>

          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              disabled={isSaving}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--blue)] text-sm font-semibold text-white shadow-[var(--shadow-sm)] transition hover:bg-[var(--blue-dark)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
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
                  در حال ورود...
                </>
              ) : (
                "ورود و ادامه"
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-xl border border-[var(--border)] px-4 text-sm font-semibold text-[var(--ink-2)] shadow-[var(--shadow-sm)] transition hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)]"
            >
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
