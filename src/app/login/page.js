"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Button,
  Field,
  Input,
  Notice,
  Panel,
} from "@/components/admin/FormControls";
import { writeApi } from "@/lib/client-api";

function normalizeDigits(value) {
  return value.replace(/[^0-9]/g, "");
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin";

  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleRequestOtp(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      await writeApi("/api/admin-auth/request-otp", { phone });
      setStep("code");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleVerifyOtp(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      await writeApi("/api/admin-auth/verify-otp", { phone, code });
      router.replace(nextPath);
      router.refresh();
    } catch (verifyError) {
      setError(verifyError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 px-4">
      {/* Background Shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -bottom-40 left-0 h-[30rem] w-[30rem] rounded-full bg-sky-100/50 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <div
            className="
          mx-auto
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-3xl
          bg-gradient-to-br
          from-blue-600
          to-blue-700
          shadow-xl
          shadow-blue-200
        "
          >
            <svg
              className="h-8 w-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
              />
            </svg>
          </div>

          <h1 className="mt-5 text-3xl font-black text-slate-900">
            پنل مدیریت کارخانه
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            مدیریت محصولات، سفارش‌ها و عملیات کارخانه
          </p>

          {/* Step Indicator */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="flex items-center gap-2">
              <div
                className={`
              flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold
              ${
                step === "phone"
                  ? "bg-blue-600 text-white"
                  : "bg-green-500 text-white"
              }
            `}
              >
                1
              </div>

              <span
                className={`
              text-base font-medium
              ${step === "phone" ? "text-blue-700" : "text-slate-500"}
            `}
              >
                شماره موبایل
              </span>
            </div>

            <div className="h-px w-8 bg-slate-300" />

            <div className="flex items-center gap-2">
              <div
                className={`
              flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold
              ${
                step === "otp"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200 text-slate-500"
              }
            `}
              >
                2
              </div>

              <span
                className={`
              text-base font-medium
              ${step === "otp" ? "text-blue-700" : "text-slate-500"}
            `}
              >
                تایید کد
              </span>
            </div>
          </div>
        </div>

        {/* Card Wrapper */}
        <div
          className="
        rounded-3xl
        border
        border-white/60
        bg-white/80
        p-2
        shadow-[0_20px_60px_rgba(0,0,0,0.08)]
        backdrop-blur-xl
      "
        >
          <Panel
            eyebrow={step === "phone" ? "مرحله اول" : "مرحله دوم"}
            title={step === "phone" ? "شماره موبایل" : "کد تایید"}
            description={
              step === "phone"
                ? "شماره موبایل مدیر را وارد کن تا کد تایید برایت شبیه‌سازی شود."
                : `کد تایید برای شماره ${phone} ارسال شد (شبیه‌سازی شده، کد ثابت پروژه).`
            }
          >
            {error ? (
              <div className="mb-4">
                <Notice type="error">{error}</Notice>
              </div>
            ) : null}

            {step === "phone" ? (
              <form onSubmit={handleRequestOtp} className="space-y-5">
                <Field label="شماره موبایل">
                  <input
                    value={phone}
                    onChange={(event) =>
                      setPhone(normalizeDigits(event.target.value))
                    }
                    inputMode="numeric"
                    placeholder="09xxxxxxxxx"
                    required
                    autoFocus
                    className="text-left text-xl p-4 rounded-xl border-blue-300 border-2 focus:border-blue-600 focus:outline-none transition-colors"
                  />
                </Field>

                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "در حال ارسال..." : "دریافت کد تایید"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <Field label="کد تایید">
                  <Input
                    value={code}
                    onChange={(event) =>
                      setCode(normalizeDigits(event.target.value))
                    }
                    inputMode="numeric"
                    placeholder="1175"
                    maxLength={4}
                    required
                    autoFocus
                  />
                </Field>

                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "در حال بررسی..." : "ورود به پنل"}
                </Button>

                <button
                  type="button"
                  onClick={() => {
                    setStep("phone");
                    setCode("");
                    setError("");
                  }}
                  className="
                w-full
                rounded-xl
                py-2
                text-sm
                font-medium
                text-slate-500
                transition-all
                hover:bg-slate-50
                hover:text-blue-700
              "
                >
                  تغییر شماره موبایل
                </button>
              </form>
            )}
          </Panel>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-slate-400">Factory Management Dashboard</p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
