import { AdminShell } from "@/components/admin/AdminShell";
import { SalesManager } from "@/components/admin/SalesManager";

export default function SalesPage() {
  return (
    <AdminShell
      title="مدیریت فروش"
      description="ثبت فروش فروشگاه کنار کارخانه و مشاهده سفارش‌های ثبت‌شده."
    >
      <SalesManager />
    </AdminShell>
  );
}
