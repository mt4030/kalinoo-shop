export type NotificationKind = "success" | "error" | "info";

export type NotificationPayload = {
  kind: NotificationKind;
  title: string;
  description?: string;
  image?: string;
};

const NOTIFICATION_EVENT = "kalinoo:notification";

export function showNotification(
  notification: NotificationPayload
) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent<NotificationPayload>(
      NOTIFICATION_EVENT,
      { detail: notification }
    )
  );
}

export function subscribeToNotifications(
  callback: (notification: NotificationPayload) => void
) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handler = (event: Event) => {
    const customEvent =
      event as CustomEvent<NotificationPayload>;

    callback(customEvent.detail);
  };

  window.addEventListener(NOTIFICATION_EVENT, handler);

  return () => {
    window.removeEventListener(NOTIFICATION_EVENT, handler);
  };
}