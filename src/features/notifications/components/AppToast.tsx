import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2Icon,
  InfoIcon,
  AlertCircleIcon,
  XIcon,
} from "lucide-react";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "../../../../@/components/ui/alert";

import {
  subscribeToNotifications,
  type NotificationPayload,
} from "@/features/notifications/utils/notificationEvents";

type ToastState = NotificationPayload & {
  id: number;
};

export default function AppToast() {
  const [toast, setToast] = useState<ToastState | null>(null);

  const toastId = useRef(0);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToNotifications(
      (notification) => {
        toastId.current += 1;

        if (timeoutRef.current !== null) {
          window.clearTimeout(timeoutRef.current);
        }

        const id = toastId.current;

        setToast({
          ...notification,
          id,
        });

        timeoutRef.current = window.setTimeout(() => {
          setToast((current) =>
            current?.id === id ? null : current
          );
        }, 3500);
      }
    );

    return () => {
      unsubscribe();

      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  if (!toast) return null;

  const Icon =
    toast.kind === "success"
      ? CheckCircle2Icon
      : toast.kind === "error"
        ? AlertCircleIcon
        : InfoIcon;

  const colors = {
    success:
      "border-green-200 bg-green-50 text-green-900 [&>svg]:text-green-600",
    error:
      "border-rose-200 bg-rose-50 text-rose-900 [&>svg]:text-rose-600",
    info:
      "border-blue-200 bg-blue-50 text-blue-900 [&>svg]:text-blue-600",
  };

  return (
    <div
      dir="rtl"
      aria-live="polite"
      className="
        fixed bottom-24 right-4 z-[200]
        w-[calc(100%-32px)] max-w-md
        sm:bottom-6
      "
    >
      <Alert
        className={`
          relative shadow-lg
          animate-in slide-in-from-bottom-3 fade-in
          duration-200
          ${colors[toast.kind]}
        `}
      >
        <Icon />

        <AlertTitle className="pl-6 font-bold">
          {toast.title}
        </AlertTitle>

        {toast.description && (
          <AlertDescription>
            {toast.description}
          </AlertDescription>
        )}

        <button
          type="button"
          aria-label="بستن اعلان"
          onClick={() => setToast(null)}
          className="
            absolute left-3 top-3
            rounded-md p-1
            opacity-60 transition
            hover:bg-black/5 hover:opacity-100
          "
        >
          <XIcon size={16} />
        </button>
      </Alert>
    </div>
  );
}