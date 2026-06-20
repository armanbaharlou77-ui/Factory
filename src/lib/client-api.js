export async function readApi(path) {
  const response = await fetch(path, { cache: "no-store" });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "خطا در دریافت اطلاعات");
  }

  return payload;
}

export async function writeApi(path, body) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "خطا در ثبت اطلاعات");
  }

  return payload;
}

export async function deleteApi(path) {
  const response = await fetch(path, { method: "DELETE" });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "خطا در حذف اطلاعات");
  }

  return payload;
}

export async function uploadApi(path, file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(path, {
    method: "POST",
    body: formData,
  });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "خطا در آپلود عکس");
  }

  return payload;
}
