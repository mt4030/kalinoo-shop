export type CartToastProduct = {
  id: number;
  title: string;
  price: number;
  discount_percentage: number;
  thumbnail: string;
};

const CART_ADDED_EVENT = "kalinoo:cart-added";

export function notifyCartAdded(product: CartToastProduct) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent<CartToastProduct>(CART_ADDED_EVENT, {
      detail: product,
    })
  );
}

export function subscribeToCartAdded(
  callback: (product: CartToastProduct) => void
) {
  if (typeof window === "undefined") return () => {};

  const handler = (event: Event) => {
    const customEvent = event as CustomEvent<CartToastProduct>;
    callback(customEvent.detail);
  };

  window.addEventListener(CART_ADDED_EVENT, handler);

  return () => {
    window.removeEventListener(CART_ADDED_EVENT, handler);
  };
}