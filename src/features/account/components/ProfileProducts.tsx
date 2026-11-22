import type { ReactNode } from "react";
import { Clock3, Eye, Heart, ShoppingBag } from "lucide-react";

export type ProfileProduct = {
  id: number;
  title: string;
  thumbnail: string | null;
  price: number | null;
  discount_percentage: number | null;
};

type ProfileProductsProps = {
  favoriteCount: number;
  favorites: ProfileProduct[];
  favoritesLoading: boolean;
  favoritesError: boolean;
  recentProducts: ProfileProduct[];
  historyLoading: boolean;
  historyError: boolean;
};

function SectionHeading({
  title,
  icon,
  action,
}: {
  title: string;
  icon: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
      <div className="flex min-w-0 items-center gap-2">
        <span className="shrink-0 text-[#2457D6]">{icon}</span>
        <h2 className="truncate text-sm font-bold text-[#172554] sm:text-lg">{title}</h2>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

function ProductCard({
  product,
  icon,
}: {
  product: ProfileProduct;
  icon: ReactNode;
}) {
  const price = product.price;
  const discount = Number(product.discount_percentage ?? 0);
  const finalPrice = price === null ? null : price * (1 - discount / 100);

  return (
    <div className="flex min-w-0 items-center gap-2 rounded-xl border border-[#E2E8F0] p-2.5 transition hover:border-[#93C5FD] hover:bg-[#F8FAFC] sm:gap-3 sm:p-3">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#EFF6FF] text-[#2457D6] sm:h-16 sm:w-16">
        {product.thumbnail ? (
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-contain"
            loading="lazy"
          />
        ) : (
          icon
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 break-words text-xs font-semibold leading-6 text-[#172554] sm:text-sm">
          {product.title}
        </p>
        <p className="mt-1 break-words text-xs font-bold text-[#2457D6] sm:text-sm">
          {finalPrice === null
            ? "قیمت نامشخص"
            : `${Math.round(finalPrice).toLocaleString("fa-IR")} تومان`}
        </p>
      </div>
    </div>
  );
}

function EmptyState({ message, icon }: { message: string; icon: ReactNode }) {
  return (
    <div className="flex min-h-36 flex-col items-center justify-center gap-3 rounded-xl bg-[#F8FAFC] p-5 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2457D6]">
        {icon}
      </div>
      <p className="text-sm leading-6 text-[#64748B]">{message}</p>
    </div>
  );
}

export default function ProfileProducts({
  favoriteCount,
  favorites,
  favoritesLoading,
  favoritesError,
  recentProducts,
  historyLoading,
  historyError,
}: ProfileProductsProps) {
  return (
    <>
      {/* Favorites */}
      <section
        id="favorites"
        className="min-w-0 scroll-mt-24 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-sm sm:p-6"
      >
        <SectionHeading
          title="علاقه‌مندی‌های من"
          icon={<Heart size={20} />}
          action={
            <span className="text-xs text-[#94A3B8]">
              {favoriteCount.toLocaleString("fa-IR")} محصول
            </span>
          }
        />

        {favoritesLoading ? (
          <p className="py-8 text-center text-sm text-[#64748B]">
            در حال دریافت علاقه‌مندی‌ها...
          </p>
        ) : favoritesError ? (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            دریافت علاقه‌مندی‌ها ناموفق بود.
          </p>
        ) : favorites.length === 0 ? (
          <EmptyState
            message="هنوز محصولی به علاقه‌مندی‌های خود اضافه نکرده‌اید."
            icon={<Heart size={24} />}
          />
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
            {favorites.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                icon={<Heart size={24} />}
              />
            ))}
          </div>
        )}
      </section>

      {/* Recently viewed */}
      <section
        id="recently-viewed"
        className="min-w-0 scroll-mt-24 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-sm sm:p-6"
      >
        <SectionHeading
          title="بازدیدهای اخیر"
          icon={<Clock3 size={20} />}
          action={<span className="text-xs text-[#94A3B8]">حداکثر ۱۰ محصول</span>}
        />

        {historyLoading ? (
          <p className="py-8 text-center text-sm text-[#64748B]">
            در حال دریافت تاریخچه بازدید...
          </p>
        ) : historyError ? (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            دریافت تاریخچه بازدید ناموفق بود.
          </p>
        ) : recentProducts.length === 0 ? (
          <EmptyState
            message="هنوز محصولی را مشاهده نکرده‌اید."
            icon={<Eye size={24} />}
          />
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
            {recentProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                icon={<ShoppingBag size={24} />}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
