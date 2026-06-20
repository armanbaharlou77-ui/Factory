import { AdminShell } from "@/components/admin/AdminShell";
import { ProductManager } from "@/components/admin/ProductManager";

export default function ProductsPage() {
  return (
    <AdminShell
      title="مدیریت محصولات"
      description="محصولات از دسته‌ها و ویژگی‌های داینامیک ساخته می‌شوند."
    >
      <ProductManager />
    </AdminShell>
  );
}
