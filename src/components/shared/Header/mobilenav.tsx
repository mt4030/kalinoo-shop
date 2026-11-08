import { Store, Menu } from "lucide-react";
import { Link } from "react-router-dom";

import AccountMenu from "@/features/auth/components/AccountMenu";
import CartLink from "@/features/cart/components/CartLink";

export default function MobileBottomNav() {
  return (
    <nav
      dir="rtl"
      className="
        fixed bottom-0 left-0 right-0 z-50
        border-t border-zinc-200 bg-white
        sm:hidden
      "
    >
      <div className="mx-auto flex max-w-md items-center justify-around px-2 py-2">

        {/* فروشگاه */}
        <Link
          to="/"
          className="flex min-w-16 flex-col items-center gap-1 text-zinc-600 transition hover:text-[#2457D6]"
        >
          <Store size={22} />
          <span className="text-xs font-medium">
            فروشگاه
          </span>
        </Link>

        {/* دسته بندی */}
        <Link
          to="/categories"
          className="flex min-w-16 flex-col items-center gap-1 text-zinc-600 transition hover:text-[#2457D6]"
        >
          <Menu size={22} />
          <span className="text-xs font-medium">
            دسته بندی
          </span>
        </Link>

        {/* سبد خرید */}
        <CartLink variant="mobile" />

        {/* حساب کاربری */}
        <AccountMenu variant="mobile" />

      </div>
    </nav>
  );
}