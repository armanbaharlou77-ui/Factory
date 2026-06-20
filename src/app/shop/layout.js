import { CartProvider } from "@/components/shop/CartContext";
import { ShopHeader } from "@/components/shop/ShopHeader";

export const metadata = {
  title: "فروشگاه کارخانه",
  description: "محصولات تولیدی کارخانه با امکان خرید آنلاین",
};

export default function ShopLayout({ children }) {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-[var(--paper)] text-[var(--ink)]">
        <ShopHeader />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[var(--line)] bg-[var(--paper-raised)] py-6">
          <div className="mx-auto max-w-7xl px-5 text-center text-sm text-stone-500 lg:px-8">
            فروشگاه کارخانه — تمام محصولات از خط تولید داخلی کارخانه تهیه می‌شوند.
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
