import { NextResponse } from "next/server";

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function hasDatabaseConfig() {
  return Boolean(supabaseUrl && serviceRoleKey);
}

export async function supabaseRequest(resource, options = {}) {
  if (!hasDatabaseConfig()) {
    throw new Error("Supabase env vars are missing.");
  }

  const {
    method = "GET",
    query = {},
    body,
    prefer = method === "POST" ? "return=representation" : undefined,
  } = options;

  const url = new URL(`/rest/v1/${resource}`, supabaseUrl);

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url, {
    method,
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.message || data?.hint || "Supabase request failed.");
  }

  return data;
}

export function apiError(error, status = 500) {
  return NextResponse.json(
    {
      error: error instanceof Error ? error.message : "Unexpected server error.",
    },
    { status },
  );
}

export async function uploadToStorage(bucket, path, file) {
  if (!hasDatabaseConfig()) {
    throw new Error("Supabase env vars are missing.");
  }

  const url = new URL(`/storage/v1/object/${bucket}/${path}`, supabaseUrl);
  const arrayBuffer = await file.arrayBuffer();

  const response = await fetch(url, {
    method: "POST",
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": file.type || "application/octet-stream",
      "x-upsert": "true",
    },
    body: arrayBuffer,
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.message || data?.error || "آپلود عکس با خطا مواجه شد.");
  }

  const publicUrl = new URL(
    `/storage/v1/object/public/${bucket}/${path}`,
    supabaseUrl,
  ).toString();

  return publicUrl;
}

export async function getOrCreateCart(customerId) {
  const [existingCart] = await supabaseRequest("carts", {
    query: { customer_id: `eq.${customerId}`, select: "*" },
  });

  if (existingCart) {
    return existingCart;
  }

  const [createdCart] = await supabaseRequest("carts", {
    method: "POST",
    body: { customer_id: customerId },
  });

  return createdCart;
}
