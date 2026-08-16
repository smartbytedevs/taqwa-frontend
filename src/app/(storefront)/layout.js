import { CartDrawer } from "./_components/cart-drawer";
import { CartProvider } from "./_components/cart-context";
import { WishlistProvider } from "./_components/wishlist-context";
import { PageTransition } from "@/components/page-transition";
import { StoreFooter } from "./_components/store-footer";
import { StoreHeader } from "./_components/store-header";
import { fetchCategories } from "./lib/catalog-data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: {
    default: "TAQWA",
    template: "%s | TAQWA",
  },
  description:
    "TAQWA — Timeless modest fashion. Premium abayas and elegant everyday wear for the modern woman.",
};

export default async function StorefrontLayout({ children }) {
  let categories = [];
  try {
    categories = await fetchCategories();
  } catch {
    categories = [];
  }

  return (
    <CartProvider>
      <WishlistProvider>
        <div className="flex min-h-dvh flex-col text-ink">
          <StoreHeader categories={categories} />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <StoreFooter categories={categories} />
          <CartDrawer />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}
