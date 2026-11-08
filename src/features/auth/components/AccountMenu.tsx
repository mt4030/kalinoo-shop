import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import {
  ChevronDown,
  ChevronLeft,
  LogIn,
  LogOut,
  UserRound,
} from "lucide-react";

import { useAuth } from "@/features/auth/context/AuthProvider";
import { supabase } from "@/lib/supabase";

type AccountMenuProps = {
  variant?: "header" | "mobile";
};

export default function AccountMenu({
  variant = "header",
}: AccountMenuProps) {
  const { session, isLoading, signOut } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isMobile = variant === "mobile";

  const isLoggedIn =
    session.mode === "authenticated" ||
    session.mode === "demo";

  const userId =
    session.mode === "authenticated"
      ? session.user.id
      : null;

  // Fetch the customer's actual name from Supabase.
  const profileNameQuery = useQuery({
    queryKey: ["customer-display-name", userId],
    enabled: userId !== null,

    queryFn: async () => {
      if (!userId) return null;

      const { data, error } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", userId)
        .maybeSingle();

      if (error) throw error;

      return data?.full_name || null;
    },
  });

  // Resolve the displayed name according to the session.
  const displayName =
    session.mode === "demo"
      ? session.user.fullName
      : session.mode === "authenticated"
        ? profileNameQuery.data ||
          session.user.email?.split("@")[0] ||
          "حساب کاربری"
        : "";

  // Close desktop dropdown when clicking outside.
  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  async function handleSignOut() {
    setIsOpen(false);
    await signOut();
  }

  // Authentication loading.
  if (isLoading) {
    return (
      <div
        className={
          isMobile
            ? "flex w-[76px] flex-col items-center gap-1 text-zinc-400"
            : "flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-zinc-400"
        }
        aria-label="در حال بررسی حساب کاربری"
      >
        <UserRound size={21} />

        {isMobile && (
          <span className="text-xs">...</span>
        )}
      </div>
    );
  }

  // Guest: login/register.
  // This must come BEFORE the mobile profile link.
  if (!isLoggedIn) {
    return (
      <Link
        to="/auth/login"
        className={
          isMobile
            ? "flex w-[76px] flex-col items-center gap-1 text-zinc-600 transition hover:text-[#2457D6]"
            : "flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#2457D6] bg-[#2457D6] px-4 text-sm font-medium text-white transition hover:bg-[#173B8F]"
        }
      >
        <LogIn size={isMobile ? 22 : 18} />

        {isMobile ? (
          <span className="whitespace-nowrap text-xs font-medium">
            ورود و عضویت
          </span>
        ) : (
          <span>ورود | عضویت</span>
        )}
      </Link>
    );
  }

  // Logged-in mobile user: go directly to profile.
  if (isMobile) {
    return (
      <Link
        to="/profile"
        title={displayName}
        aria-label={`حساب کاربری ${displayName}`}
        className="
          flex w-[76px] min-w-0 flex-col
          items-center gap-1
          text-zinc-600 transition
          hover:text-[#2457D6]
        "
      >
        <UserRound size={22} />

        <span className="
          w-full truncate text-center
          text-xs font-medium
        ">
          {displayName}
        </span>
      </Link>
    );
  }

  // Desktop: profile dropdown.
  return (
    <div
      ref={menuRef}
      dir="rtl"
      className="relative"
    >
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label="منوی حساب کاربری"
        aria-expanded={isOpen}
        className="
          flex h-11 items-center justify-center
          gap-2 rounded-xl bg-rose-50
          px-4 text-zinc-900 transition
          hover:bg-rose-100
        "
      >
        <ChevronDown size={14} />
        <UserRound size={22} />
      </button>

      {isOpen && (
        <div className="
          absolute left-0 top-full z-[70]
          mt-3 w-80 max-w-[calc(100vw-24px)]
          rounded-2xl border border-zinc-100
          bg-white p-3 shadow-xl
        ">
          <Link
            to="/profile"
            onClick={() => setIsOpen(false)}
            className="
              flex items-center justify-between
              gap-3 rounded-xl px-3 py-4
              text-[#454568] transition
              hover:bg-zinc-50
            "
          >
            <span className="truncate font-bold">
              {displayName}
            </span>

            <ChevronLeft size={22} />
          </Link>

          <div className="mx-3 border-t border-zinc-100" />

          <button
            type="button"
            onClick={handleSignOut}
            className="
              flex w-full items-center
              justify-between gap-3
              rounded-xl px-3 py-4
              text-zinc-700 transition
              hover:bg-rose-50 hover:text-rose-600
            "
          >
            <span className="font-medium">
              خروج از حساب کاربری
            </span>

            <LogOut size={22} />
          </button>
        </div>
      )}
    </div>
  );
}