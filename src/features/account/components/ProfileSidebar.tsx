import {
  Eye,
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  Settings,
  ShoppingBag,
  UserRound,
} from "lucide-react";

const menuItems = [
  { label: "نمای کلی", href: "#overview", icon: <LayoutDashboard size={18} /> },
  { label: "سفارش‌های من", href: "#orders", icon: <ShoppingBag size={18} /> },
  { label: "علاقه‌مندی‌ها", href: "#favorites", icon: <Heart size={18} /> },
  { label: "بازدیدهای اخیر", href: "#recently-viewed", icon: <Eye size={18} /> },
  { label: "آدرس‌های من", href: "#addresses", icon: <MapPin size={18} /> },
  { label: "اطلاعات حساب", href: "#account-info", icon: <Settings size={18} /> },
];

type ProfileSidebarProps = {
  customerName: string;
  customerEmail: string;
  avatarUrl: string | null;
  isSigningOut: boolean;
  signOutError: string;
  onSignOut: () => void;
};

export default function ProfileSidebar({
  customerName,
  customerEmail,
  avatarUrl,
  isSigningOut,
  signOutError,
  onSignOut,
}: ProfileSidebarProps) {
  return (
    <aside className="h-fit min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-sm lg:sticky lg:top-24">
      {/* Customer identity */}
      <div className="mb-4 flex min-w-0 items-center gap-3 border-b border-[#E2E8F0] px-2 pb-4 pt-2">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#DBEAFE] text-[#2457D6]">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={customerName}
              className="h-full w-full object-cover"
            />
          ) : (
            <UserRound size={25} />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{customerName}</p>
          <p dir="ltr" className="mt-1 truncate text-right text-xs text-[#94A3B8]">
            {customerEmail}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex min-w-0 items-center gap-2 rounded-xl border border-transparent bg-[#F8FAFC] px-2.5 py-3 text-xs font-medium text-[#64748B] transition hover:border-[#DBEAFE] hover:bg-[#EFF6FF] hover:text-[#2457D6] sm:gap-3 sm:px-3 sm:text-sm lg:border-transparent lg:bg-transparent"
          >
            <span className="shrink-0">{item.icon}</span>
            <span className="min-w-0 truncate">{item.label}</span>
          </a>
        ))}
      </nav>

      {/* Sign out */}
      <div className="mt-4 border-t border-[#E2E8F0] pt-3">
        {signOutError && (
          <p className="mb-2 rounded-lg bg-red-50 p-2 text-xs text-red-600">
            {signOutError}
          </p>
        )}

        <button
          type="button"
          onClick={onSignOut}
          disabled={isSigningOut}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LogOut size={18} />
          {isSigningOut ? "در حال خروج..." : "خروج از حساب"}
        </button>
      </div>
    </aside>
  );
}
