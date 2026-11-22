import type { ReactNode } from "react";
import {
  BadgeCheck,
  Heart,
  Mail,
  MapPin,
  Phone,
  UserRound,
  Eye,
} from "lucide-react";

export type CustomerProfile = {
  full_name: string;
  avatar_url: string | null;
  phone: string | null;
  role: string;
};

export type CustomerAddress = {
  id: number;
  phone: string;
  full_address: string;
  is_default: boolean;
  created_at: string;
};

type ProfileInfoProps = {
  isAuthenticated: boolean;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  accountType: string;
  favoriteCount: number;
  historyCount: number;
  profileLoading: boolean;
  profileError: boolean;
  addresses: CustomerAddress[];
  addressesLoading: boolean;
  addressesError: boolean;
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
        <h2 className="truncate text-sm font-bold text-[#172554] sm:text-lg">
          {title}
        </h2>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-sm sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2 sm:mb-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2457D6] sm:h-10 sm:w-10">
          {icon}
        </div>
        <span className="hidden text-xs text-[#94A3B8] sm:inline">آمار حساب</span>
      </div>
      <p className="break-words text-xl font-bold text-[#172554] sm:text-2xl">{value}</p>
      <p className="mt-1 text-xs font-medium text-[#334155] sm:text-sm">{title}</p>
      <p className="mt-2 text-[11px] leading-5 text-[#94A3B8] sm:text-xs">{description}</p>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex min-h-36 flex-col items-center justify-center gap-3 rounded-xl bg-[#F8FAFC] p-5 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2457D6]">
        <MapPin size={24} />
      </div>
      <p className="text-sm leading-6 text-[#64748B]">{message}</p>
    </div>
  );
}

export default function ProfileInfo({
  isAuthenticated,
  customerName,
  customerEmail,
  customerPhone,
  accountType,
  favoriteCount,
  historyCount,
  profileLoading,
  profileError,
  addresses,
  addressesLoading,
  addressesError,
}: ProfileInfoProps) {
  return (
    <>
      {/* Statistics */}
      <section className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        <StatCard
          title="علاقه‌مندی‌ها"
          value={favoriteCount.toLocaleString("fa-IR")}
          description="محصولات ذخیره‌شده"
          icon={<Heart size={21} />}
        />
        <StatCard
          title="بازدیدهای اخیر"
          value={historyCount.toLocaleString("fa-IR")}
          description="حداکثر ۱۰ محصول اخیر"
          icon={<Eye size={21} />}
        />
        <StatCard
          title="آدرس‌ها"
          value={isAuthenticated ? addresses.length.toLocaleString("fa-IR") : "۰"}
          description="آدرس‌های ذخیره‌شده"
          icon={<MapPin size={21} />}
        />
      </section>

      {/* Account information */}
      <section
        id="account-info"
        className="min-w-0 scroll-mt-24 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-sm sm:p-6"
      >
        <SectionHeading title="اطلاعات حساب کاربری" icon={<UserRound size={20} />} />

        {profileLoading && (
          <p className="mb-4 text-sm text-[#64748B]">
            در حال دریافت اطلاعات پروفایل...
          </p>
        )}

        {profileError && (
          <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            دریافت اطلاعات پروفایل ناموفق بود. لطفاً صفحه را دوباره بارگذاری کنید.
          </p>
        )}

        <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <p className="mb-2 text-xs text-[#94A3B8]">نام و نام خانوادگی</p>
            <div className="flex min-w-0 items-center gap-2 text-sm font-medium">
              <UserRound size={17} className="shrink-0 text-[#64748B]" />
              <span className="break-words">{customerName}</span>
            </div>
          </div>

          <div className="min-w-0">
            <p className="mb-2 text-xs text-[#94A3B8]">ایمیل</p>
            <div className="flex min-w-0 items-start gap-2 text-sm font-medium">
              <Mail size={17} className="mt-0.5 shrink-0 text-[#64748B]" />
              <span dir="ltr" className="min-w-0 break-all">{customerEmail}</span>
            </div>
          </div>

          <div className="min-w-0">
            <p className="mb-2 text-xs text-[#94A3B8]">شماره تلفن</p>
            <div className="flex items-center gap-2 text-sm font-medium text-[#64748B]">
              <Phone size={17} className="shrink-0" />
              <span dir="ltr">{customerPhone}</span>
            </div>
          </div>

          <div className="min-w-0">
            <p className="mb-2 text-xs text-[#94A3B8]">نوع حساب</p>
            <div className="flex items-center gap-2 text-sm font-medium">
              <BadgeCheck size={17} className="shrink-0 text-[#2457D6]" />
              <span>{accountType}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Saved addresses */}
      <section
        id="addresses"
        className="min-w-0 scroll-mt-24 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-sm sm:p-6"
      >
        <SectionHeading
          title="آدرس‌های من"
          icon={<MapPin size={20} />}
          action={
            <span className="text-xs text-[#94A3B8]">
              {addresses.length.toLocaleString("fa-IR")} آدرس
            </span>
          }
        />

        {!isAuthenticated ? (
          <EmptyState message="برای مشاهده آدرس‌های ذخیره‌شده، وارد حساب واقعی خود شوید." />
        ) : addressesLoading ? (
          <p className="py-8 text-center text-sm text-[#64748B]">در حال دریافت آدرس‌ها...</p>
        ) : addressesError ? (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">دریافت آدرس‌ها ناموفق بود.</p>
        ) : addresses.length === 0 ? (
          <EmptyState message="هنوز آدرسی ثبت نکرده‌اید." />
        ) : (
          <div className="space-y-3">
            {addresses.map((address) => (
              <div
                key={address.id}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 sm:p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="shrink-0 text-[#2457D6]" />
                    <span className="text-sm font-semibold">
                      آدرس {address.is_default ? "پیش‌فرض" : "ذخیره‌شده"}
                    </span>
                  </div>
                  {address.is_default && (
                    <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-xs text-[#2457D6]">
                      پیش‌فرض
                    </span>
                  )}
                </div>

                <p className="mt-3 break-words text-sm leading-7 text-[#64748B]">
                  {address.full_address}
                </p>

                <div className="mt-3 flex items-center gap-2 text-xs text-[#64748B]">
                  <Phone size={14} className="shrink-0" />
                  <span dir="ltr">{address.phone}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
