export const demoKpis = [
  { label: "دسته محصول", value: "۳" },
  { label: "ویژگی داینامیک", value: "۹" },
  { label: "ماژول اصلی", value: "۴" },
];

export const demoCategories = [
  {
    name: "کفش",
    products: 50,
    attributes: ["سایز", "رنگ", "جنس رویه", "نوع کفی"],
  },
  {
    name: "پیرهن",
    products: 85,
    attributes: ["سایز", "جنس پارچه", "رنگ", "نوع یقه"],
  },
  {
    name: "موتور",
    products: 24,
    attributes: ["حجم موتور", "مدل", "رنگ", "سال ساخت"],
  },
];

export const implementationSteps = [
  {
    title: "۱. دیتابیس",
    description: "جدول‌ها را در Supabase با فایل schema.sql بساز.",
  },
  {
    title: "۲. API",
    description: "Route Handlerهای Next.js داده‌ها را از Supabase می‌خوانند.",
  },
  {
    title: "۳. پنل مدیریت",
    description: "فرم‌های دسته، ویژگی، محصول، تولید و فروش را به API وصل کن.",
  },
  {
    title: "۴. گزارش‌ها",
    description: "فروش، موجودی کم، تولید ماهانه و محصولات پرفروش را نمایش بده.",
  },
];
