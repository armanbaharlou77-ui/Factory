import { AdminShell } from "@/components/admin/AdminShell";
import { ProductionManager } from "@/components/admin/ProductionManager";

export default function ProductionPage() {
  return (
    <AdminShell
      title="مدیریت تولید"
      description="ثبت تولید روزانه یا batch تولید برای محصولات کارخانه."
    >
      <ProductionManager />
    </AdminShell>
  );
}
