import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BadgeCheck } from "lucide-react";

import { useAuth } from "@/features/auth/context/AuthProvider";
import { supabase } from "@/lib/supabase";

import { useFavoritesStore } from "@/features/favorites/store/favoritesStore";
import { useRecentlyViewedStore } from "@/features/history/store/recentlyViewedStore";
import type { CustomerAddress, CustomerProfile } from "@/features/account/components/ProfileInfo";
import type { ProfileProduct } from "@/features/account/components/ProfileProducts";
import type { CustomerOrderWithItems } from "@/features/account/components/ProfileOrders";
import ProfileSidebar from "@/features/account/components/ProfileSidebar";
import ProfileInfo from "@/features/account/components/ProfileInfo";
import ProfileOrders from "@/features/account/components/ProfileOrders";
import ProfileProducts from "@/features/account/components/ProfileProducts";



// Fetch product details using canonical database product IDs.
async function getProductsByIds(
  productIds: number[]
): Promise<ProfileProduct[]> {
  const uniqueIds = [...new Set(productIds)];

  if (uniqueIds.length === 0) return [];

  const { data, error } = await supabase
    .from("products")
    .select("id, title, thumbnail, price, discount_percentage")
    .in("id", uniqueIds);

  if (error) throw error;

  // Supabase .in() does not guarantee the requested order.
  const productMap = new Map(
    (data ?? []).map((product) => [Number(product.id), product])
  );

  return uniqueIds
    .map((id) => productMap.get(id))
    .filter((product): product is ProfileProduct => product !== undefined);
}

export default function Profile() {
  const { session, isLoading, signOut } = useAuth();
  const navigate = useNavigate();

  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");

  const isDemo = session.mode === "demo";
  const isAuthenticated = session.mode === "authenticated";
  const userId = isAuthenticated ? session.user.id : null;

  // Demo-only local stores.
  const demoFavoriteIds = useFavoritesStore((state) => state.productIds);
  const localHistoryIds = useRecentlyViewedStore((state) => state.productIds);

  // Customer profile.
  const profileQuery = useQuery<CustomerProfile>({
    queryKey: ["customer-profile", userId],
    enabled: userId !== null,
    queryFn: async () => {
      if (!userId) throw new Error("User is not authenticated");

      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, avatar_url, phone, role")
        .eq("id", userId)
        .single();

      if (error) throw error;
      return data as CustomerProfile;
    },
  });

  // Favorite product IDs.
  const favoritesQuery = useQuery<number[]>({
    queryKey: ["profile-favorites", userId],
    enabled: userId !== null,
    queryFn: async () => {
      if (!userId) throw new Error("User is not authenticated");

      const { data, error } = await supabase
        .from("favorites")
        .select("product_id")
        .eq("user_id", userId)
        .order("id", { ascending: false });

      if (error) throw error;
      return (data ?? []).map((item) => Number(item.product_id));
    },
  });

  const favoriteIds = isAuthenticated
    ? favoritesQuery.data ?? []
    : isDemo
      ? demoFavoriteIds
      : [];

  // Favorite product details.
  const favoriteProductsQuery = useQuery<ProfileProduct[]>({
    queryKey: ["profile-favorite-products", userId, favoriteIds],
    enabled: favoriteIds.length > 0,
    queryFn: () => getProductsByIds(favoriteIds),
  });

  // Recently viewed product IDs.
  const historyQuery = useQuery<number[]>({
    queryKey: ["profile-recently-viewed", userId],
    enabled: userId !== null,
    queryFn: async () => {
      if (!userId) throw new Error("User is not authenticated");

      const { data, error } = await supabase
        .from("recently_viewed")
        .select("product_id")
        .eq("user_id", userId)
        .order("viewed_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(10);

      if (error) throw error;
      return (data ?? []).map((item) => Number(item.product_id));
    },
  });

  const historyIds = isAuthenticated
    ? historyQuery.data ?? []
    : localHistoryIds.slice(0, 10);

  // Recently viewed product details.
  const historyProductsQuery = useQuery<ProfileProduct[]>({
    queryKey: ["profile-history-products", userId, historyIds],
    enabled: historyIds.length > 0,
    queryFn: () => getProductsByIds(historyIds),
  });

  // Saved addresses.
  const addressesQuery = useQuery<CustomerAddress[]>({
    queryKey: ["customer-addresses", userId],
    enabled: userId !== null,
    queryFn: async () => {
      if (!userId) throw new Error("User is not authenticated");

      const { data, error } = await supabase
        .from("addresses")
        .select("id, phone, full_address, is_default, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as CustomerAddress[];
    },
  });

  // Customer orders and their purchased items.
  const ordersQuery = useQuery<CustomerOrderWithItems[]>({
    queryKey: ["customer-orders", userId],
    enabled: userId !== null,
    queryFn: async () => {
      if (!userId) throw new Error("User is not authenticated");

      const { data: ordersData, error: ordersError } = await supabase
        .from("orders")
        .select(
          "id, order_number, status, total, created_at, shipping_full_name, shipping_phone, shipping_address, shipping_city, shipping_postal_code, shipping_method, shipping_fee"
        )
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(20);

      if (ordersError) throw ordersError;

      const orders = (ordersData ?? []) as unknown as Omit<
        CustomerOrderWithItems,
        "items"
      >[];

      if (orders.length === 0) return [];

      const orderIds = orders.map((order) => order.id);

      const { data: itemsData, error: itemsError } = await supabase
        .from("order_items")
        .select("id, order_id, product_id, product_title, unit_price, quantity")
        .in("order_id", orderIds)
        .order("id", { ascending: true });

      if (itemsError) throw itemsError;

      const itemsByOrder = new Map<number, CustomerOrderWithItems["items"]>();

      for (const item of itemsData ?? []) {
        const orderId = Number(item.order_id);
        const currentItems = itemsByOrder.get(orderId) ?? [];
        currentItems.push(item as CustomerOrderWithItems["items"][number]);
        itemsByOrder.set(orderId, currentItems);
      }

      return orders.map((order) => ({
        ...order,
        items: itemsByOrder.get(Number(order.id)) ?? [],
      }));
    },
  });

  // Customer-facing information.
  const profile = profileQuery.data;

  const customerName =
    session.mode === "demo"
      ? session.user.fullName
      : session.mode === "authenticated"
        ? profile?.full_name || session.user.email?.split("@")[0] || "مشتری کالینو"
        : "مهمان";

  const customerEmail =
    session.mode === "guest"
      ? "هنوز وارد حساب نشده‌اید"
      : session.user.email || "ایمیل ثبت نشده";

  const customerPhone = isDemo
    ? "کاربر آزمایشی"
    : profile?.phone || "ثبت نشده";

  const accountType = isDemo
    ? "کاربر آزمایشی"
    : profile?.role === "admin"
      ? "مدیر"
      : "مشتری";

  const favoriteProducts = favoriteProductsQuery.data ?? [];
  const recentProducts = historyProductsQuery.data ?? [];
  const addresses = isAuthenticated ? addressesQuery.data ?? [] : [];
  const orders = ordersQuery.data ?? [];

  async function handleSignOut() {
    try {
      setIsSigningOut(true);
      setSignOutError("");
      await signOut();
      navigate("/", { replace: true });
    } catch {
      setSignOutError("خروج از حساب انجام نشد. دوباره تلاش کنید.");
    } finally {
      setIsSigningOut(false);
    }
  }

  if (isLoading) {
    return (
      <div
        dir="rtl"
        className="flex min-h-[60vh] items-center justify-center bg-[#F8FAFC] px-4"
      >
        <p className="text-center text-sm text-[#64748B]">
          در حال بارگذاری اطلاعات حساب...
        </p>
      </div>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen min-w-0 overflow-x-hidden bg-[#F8FAFC] pb-28 text-[#172554] sm:pb-10"
    >
      <div className="mx-auto w-full max-w-7xl min-w-0 px-3 py-4 sm:px-6 sm:py-8 lg:px-8">
        {/* Page heading */}
        <div
          id="overview"
          className="mb-5 flex min-w-0 flex-col justify-between gap-3 sm:mb-6 sm:flex-row sm:items-center"
        >
          <div className="min-w-0">
            <p className="mb-2 text-xs text-[#64748B] sm:text-sm">
              خانه / حساب کاربری
            </p>
            <h1 className="text-xl font-bold sm:text-3xl">حساب کاربری من</h1>
            <p className="mt-2 text-xs text-[#64748B] sm:text-sm">
              مدیریت اطلاعات شخصی و فعالیت‌های شما
            </p>
          </div>

          {isDemo && (
            <span className="flex w-fit items-center gap-1 rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-[#2457D6]">
              <BadgeCheck size={15} />
              کاربر آزمایشی
            </span>
          )}

          {isAuthenticated && (
            <span className="flex w-fit items-center gap-1 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
              <BadgeCheck size={15} />
              مشتری عضو شده
            </span>
          )}
        </div>

        {/* Session information */}
        {(isDemo || isAuthenticated) && (
          <div className="mb-5 rounded-xl border border-blue-100 bg-[#EFF6FF] p-3 sm:mb-6 sm:p-4">
            <p className="text-sm font-semibold text-[#173B8F]">
              {isDemo ? "حساب آزمایشی" : "اطلاعات حساب واقعی"}
            </p>
            <p className="mt-1 text-xs leading-6 text-[#475569]">
              {isDemo
                ? "علاقه‌مندی‌ها و بازدیدهای اخیر این حساب در مرورگر شما ذخیره می‌شوند."
                : "اطلاعات شخصی، علاقه‌مندی‌ها، بازدیدهای اخیر، سفارش‌ها و آدرس‌های شما از پایگاه داده دریافت می‌شوند."}
            </p>
          </div>
        )}

        {/* Main layout */}
        <div className="grid min-w-0 gap-4 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-6">
          <ProfileSidebar
            customerName={customerName}
            customerEmail={customerEmail}
            avatarUrl={isAuthenticated ? profile?.avatar_url ?? null : null}
            isSigningOut={isSigningOut}
            signOutError={signOutError}
            onSignOut={handleSignOut}
          />

          <div className="min-w-0 space-y-4 sm:space-y-6">
            <ProfileInfo
              isAuthenticated={isAuthenticated}
              customerName={customerName}
              customerEmail={customerEmail}
              customerPhone={customerPhone}
              accountType={accountType}
              favoriteCount={favoriteIds.length}
              historyCount={historyIds.length}
              profileLoading={profileQuery.isLoading}
              profileError={Boolean(profileQuery.error)}
              addresses={addresses}
              addressesLoading={addressesQuery.isLoading}
              addressesError={Boolean(addressesQuery.error)}
            />

            <ProfileOrders
              isAuthenticated={isAuthenticated}
              orders={orders}
              isLoading={ordersQuery.isLoading}
              isError={Boolean(ordersQuery.error)}
            />

            <ProfileProducts
              favoriteCount={favoriteIds.length}
              favorites={favoriteProducts}
              favoritesLoading={
                (isAuthenticated && favoritesQuery.isLoading) ||
                favoriteProductsQuery.isLoading
              }
              favoritesError={
                Boolean(favoritesQuery.error) ||
                Boolean(favoriteProductsQuery.error)
              }
              recentProducts={recentProducts}
              historyLoading={
                (isAuthenticated && historyQuery.isLoading) ||
                historyProductsQuery.isLoading
              }
              historyError={
                Boolean(historyQuery.error) ||
                Boolean(historyProductsQuery.error)
              }
            />

            {/* Continue shopping */}
            <div className="flex flex-col gap-4 rounded-xl bg-[#173B8F] p-4 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="min-w-0">
                <h3 className="font-bold">به خرید خود ادامه دهید</h3>
                <p className="mt-2 text-xs leading-6 text-blue-100 sm:text-sm">
                  محصولات جدید کالینو را مشاهده کنید.
                </p>
              </div>

              <Link
                to="/products/search"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#173B8F] transition hover:bg-blue-50 sm:w-auto"
              >
                مشاهده محصولات
                <ArrowLeft size={17} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
