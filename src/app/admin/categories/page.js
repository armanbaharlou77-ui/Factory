import { AdminShell } from "@/components/admin/AdminShell";
import { CategoryManager } from "@/components/admin/CategoryManager";

export default function CategoriesPage() {
  return (
    <AdminShell
      title="مدیریت دسته‌ها و ویژگی‌ها"
      description="اول دسته محصول را تعریف کن، بعد ویژگی‌های مخصوص همان دسته را بساز."
    >
      <CategoryManager />
    </AdminShell>
  );
}
