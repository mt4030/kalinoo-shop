import type { ReactNode } from "react";
import { Clock3, MapPin, Package, Phone, ShoppingBag } from "lucide-react";

type CustomerOrder = {
  id: number;
  order_number: string | null;
  status: string | null;
  total: number | string | null;
  created_at: string | null;
  shipping_full_name: string | null;
  shipping_phone: string | null;
  shipping_address: string | null;
  shipping_city: string | null;
  shipping_postal_code: string | null;
  shipping_method: string | null;
  shipping_fee: number | string | null;
};

type CustomerOrderItem = {
  id: number;
  order_id: number;
  product_id: number | null;
  product_title: string | null;
  unit_price: number | string | null;
  quantity: number | null;
};

export type CustomerOrderWithItems = CustomerOrder & {
  items: CustomerOrderItem[];
};

type ProfileOrdersProps = {
  isAuthenticated: boolean;
  orders: CustomerOrderWithItems[];
  isLoading: boolean;
  isError: boolean;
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

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex min-h-36 flex-col items-center justify-center gap-3 rounded-xl bg-[#F8FAFC] p-5 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2457D6]">
        <ShoppingBag size={24} />
      </div>
      <p className="text-sm leading-6 text-[#64748B]">{message}</p>
    </div>
  );
}

function formatOrderAmount(value: number | string | null) {
  return `${Number(value ?? 0).toLocaleString("fa-IR", {
    maximumFractionDigits: 2,
  })} تومان`;
}

function formatOrderDate(value: string | null) {
  if (!value) return "تاریخ نامشخص";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "تاریخ نامشخص";

  return date.toLocaleString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const orderStatusLabels: Record<string, string> = {
  confirmed: "ثبت شده",
  pending: "در انتظار تأیید",
  processing: "در حال آماده‌سازی",
  shipped: "ارسال شده",
  delivered: "تحویل داده شده",
  cancelled: "لغو شده",
};

function getOrderStatusStyle(status: string | null) {
  switch (status) {
    case "confirmed":
    case "delivered":
      return "bg-emerald-50 text-emerald-700";
    case "shipped":
    case "processing":
      return "bg-blue-50 text-blue-700";
    case "cancelled":
      return "bg-red-50 text-red-700";
    default:
      return "bg-amber-50 text-amber-700";
  }
}

function OrderCard({ order }: { order: CustomerOrderWithItems }) {
  const itemCount = order.items.reduce(
    (sum, item) => sum + Number(item.quantity ?? 0),
    0
  );

  return (
    <article className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
      {/* Order header */}
      <div className="flex flex-col gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="min-w-0">
          <p className="text-xs text-[#94A3B8]">شماره سفارش</p>
          <p dir="ltr" className="mt-1 break-all text-sm font-bold text-[#173B8F]">
            {order.order_number || `#${order.id}`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getOrderStatusStyle(order.status)}`}>
            {orderStatusLabels[order.status ?? ""] ?? order.status ?? "نامشخص"}
          </span>
          <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
            <Clock3 size={15} />
            {formatOrderDate(order.created_at)}
          </div>
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        {/* Purchased products */}
        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#172554]">
              <Package size={17} className="text-[#2457D6]" />
              محصولات سفارش
            </h3>
            <span className="text-xs text-[#94A3B8]">
              {itemCount.toLocaleString("fa-IR")} عدد
            </span>
          </div>

          {order.items.length === 0 ? (
            <p className="rounded-lg bg-[#F8FAFC] p-3 text-xs text-[#64748B]">
              اطلاعات محصولات این سفارش در دسترس نیست.
            </p>
          ) : (
            <div className="space-y-3">
              {order.items.map((item) => {
                const unitPrice = Number(item.unit_price ?? 0);
                const quantity = Number(item.quantity ?? 0);

                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-2 rounded-lg border border-[#F1F5F9] p-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="break-words text-sm font-semibold leading-6 text-[#334155]">
                        {item.product_title || "محصول حذف‌شده"}
                      </p>
                      <p className="mt-1 text-xs text-[#94A3B8]">
                        قیمت واحد: {formatOrderAmount(item.unit_price)}
                        {" · "}
                        تعداد: {quantity.toLocaleString("fa-IR")}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-bold text-[#172554]">
                      {formatOrderAmount(unitPrice * quantity)}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Shipping address */}
        <section className="rounded-xl border border-[#DBEAFE] bg-[#F8FAFF] p-4">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#173B8F]">
            <MapPin size={17} />
            آدرس ارسال سفارش
          </h3>
          <p className="text-sm font-semibold text-[#334155]">
            {order.shipping_full_name || "نام گیرنده ثبت نشده"}
          </p>
          <p className="mt-2 break-words text-sm leading-7 text-[#64748B]">
            {order.shipping_city ? `${order.shipping_city}، ` : ""}
            {order.shipping_address || "آدرس ثبت نشده"}
          </p>
          {order.shipping_postal_code && (
            <p className="mt-2 text-xs text-[#64748B]">
              کد پستی: {order.shipping_postal_code}
            </p>
          )}
          {order.shipping_phone && (
            <div className="mt-3 flex items-center gap-2 text-xs text-[#64748B]">
              <Phone size={14} />
              <span dir="ltr">{order.shipping_phone}</span>
            </div>
          )}
        </section>

        {/* Order total */}
        <section className="space-y-3 border-t border-dashed border-[#E2E8F0] pt-4">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="text-[#64748B]">روش ارسال</span>
            <span className="font-medium text-[#334155]">
              {order.shipping_method === "express"
                ? "ارسال سریع"
                : order.shipping_method === "standard"
                  ? "ارسال استاندارد"
                  : "نامشخص"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="text-[#64748B]">هزینه ارسال</span>
            <span className="font-medium text-[#334155]">
              {formatOrderAmount(order.shipping_fee)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
            <span className="text-sm font-bold text-[#172554]">مبلغ کل سفارش</span>
            <span className="text-lg font-bold text-[#2457D6]">
              {formatOrderAmount(order.total)}
            </span>
          </div>
        </section>
      </div>
    </article>
  );
}

export default function ProfileOrders({
  isAuthenticated,
  orders,
  isLoading,
  isError,
}: ProfileOrdersProps) {
  return (
    <section
      id="orders"
      className="min-w-0 scroll-mt-24 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-sm sm:p-6"
    >
      <SectionHeading
        title="سفارش‌های من"
        icon={<ShoppingBag size={20} />}
        action={
          <span className="text-xs text-[#94A3B8]">
            {isAuthenticated ? orders.length.toLocaleString("fa-IR") : "۰"} سفارش
          </span>
        }
      />

      {!isAuthenticated ? (
        <EmptyState message="برای مشاهده سفارش‌های خود باید وارد حساب کاربری واقعی شوید." />
      ) : isLoading ? (
        <p className="py-8 text-center text-sm text-[#64748B]">
          در حال دریافت سفارش‌های شما...
        </p>
      ) : isError ? (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm leading-6 text-red-600">
          دریافت سفارش‌ها ناموفق بود. دسترسی خواندن جدول‌های orders و order_items را در Supabase بررسی کنید.
        </p>
      ) : orders.length === 0 ? (
        <EmptyState message="هنوز سفارشی ثبت نکرده‌اید. پس از ثبت سفارش، جزئیات خریدتان اینجا نمایش داده می‌شود." />
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </section>
  );
}
