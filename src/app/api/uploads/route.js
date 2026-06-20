import { NextResponse } from "next/server";
import { apiError, hasDatabaseConfig, uploadToStorage } from "@/lib/supabase-rest";

const BUCKET = "product-images";
const MAX_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];

export async function POST(request) {
  if (!hasDatabaseConfig()) {
    return apiError(new Error("Supabase env vars are missing."), 400);
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return apiError(new Error("فایل عکس ارسال نشده است."), 400);
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return apiError(
        new Error("فرمت عکس باید PNG، JPG، WEBP یا GIF باشد."),
        400,
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return apiError(new Error("حجم عکس باید کمتر از ۵ مگابایت باشد."), 400);
    }

    const extension = file.name?.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${crypto.randomUUID()}.${extension}`;

    const publicUrl = await uploadToStorage(BUCKET, path, file);

    return NextResponse.json({ data: { url: publicUrl } }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
