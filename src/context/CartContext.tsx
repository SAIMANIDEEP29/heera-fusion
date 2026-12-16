"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import type { CartItem, DietaryType, OrderType } from "@/types/menu";

interface AddToCartPayload {
  itemId: string;
  name: string;
  categoryId: string;
  dietary: DietaryType;
  portion: string;
  quantity?: number;
  instructions?: string;
  image?: string;
}

interface PersistedCartState {
  items: CartItem[];
  orderType: OrderType;
  orderNotes: string;
  customerName: string;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  orderType: OrderType;
  orderNotes: string;
  customerName: string;
  toastMessage: string | null;
  totalItems: number;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  setOrderType: (type: OrderType) => void;
  setOrderNotes: (notes: string) => void;
  setCustomerName: (name: string) => void;
  addItem: (payload: AddToCartPayload) => void;
  updateQuantity: (key: string, quantity: number) => void;
  updateInstructions: (key: string, instructions: string) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "heera-fusion-cart-v1";

const DEFAULT_PERSISTED_STATE: PersistedCartState = {
  items: [],
  orderType: "Dine-In",
  orderNotes: "",
  customerName: "",
};

let cachedRaw: string | null = null;
let cachedSnapshot: PersistedCartState = DEFAULT_PERSISTED_STATE;
const listeners = new Set<() => void>();

function emitStoreChange() {
  listeners.forEach((listener) => listener());
}

function getSnapshot(): PersistedCartState {
  if (typeof window === "undefined") return DEFAULT_PERSISTED_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedSnapshot;
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = DEFAULT_PERSISTED_STATE;
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedCartState>;
    cachedSnapshot = {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      orderType: parsed.orderType ?? "Dine-In",
      orderNotes: typeof parsed.orderNotes === "string" ? parsed.orderNotes : "",
      customerName: typeof parsed.customerName === "string" ? parsed.customerName : "",
    };
    return cachedSnapshot;
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

function getServerSnapshot(): PersistedCartState {
  return DEFAULT_PERSISTED_STATE;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cachedRaw = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function updatePersistedState(
  updater: (prev: PersistedCartState) => PersistedCartState
) {
  const next = updater(getSnapshot());
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedSnapshot = next;
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    cachedSnapshot = next;
  }
  emitStoreChange();
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const persisted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addItem = (payload: AddToCartPayload) => {
    const qty = payload.quantity ?? 1;
    const key = `${payload.itemId}::${payload.portion}`;
    updatePersistedState((prev) => {
      const existing = prev.items.find((entry) => entry.key === key);
      const nextItems = existing
        ? prev.items.map((entry) =>
            entry.key === key
              ? {
                  ...entry,
                  quantity: entry.quantity + qty,
                  instructions: payload.instructions || entry.instructions,
                }
              : entry
          )
        : [
            ...prev.items,
            {
              key,
              itemId: payload.itemId,
              name: payload.name,
              categoryId: payload.categoryId,
              dietary: payload.dietary,
              portion: payload.portion,
              quantity: qty,
              instructions: payload.instructions ?? "",
              image: payload.image,
            },
          ];
      return { ...prev, items: nextItems };
    });
    setToastMessage(`Added ${payload.name} (${payload.portion})`);
  };

  const updateQuantity = (key: string, quantity: number) => {
    updatePersistedState((prev) => ({
      ...prev,
      items:
        quantity <= 0
          ? prev.items.filter((entry) => entry.key !== key)
          : prev.items.map((entry) =>
              entry.key === key ? { ...entry, quantity } : entry
            ),
    }));
  };

  const updateInstructions = (key: string, instructions: string) => {
    updatePersistedState((prev) => ({
      ...prev,
      items: prev.items.map((entry) =>
        entry.key === key ? { ...entry, instructions } : entry
      ),
    }));
  };

  const removeItem = (key: string) => {
    updatePersistedState((prev) => ({
      ...prev,
      items: prev.items.filter((entry) => entry.key !== key),
    }));
  };

  const clearCart = () => {
    updatePersistedState((prev) => ({
      ...prev,
      items: [],
      orderNotes: "",
    }));
  };

  const totalItems = persisted.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items: persisted.items,
        isOpen,
        orderType: persisted.orderType,
        orderNotes: persisted.orderNotes,
        customerName: persisted.customerName,
        toastMessage,
        totalItems,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        toggleCart: () => setIsOpen((v) => !v),
        setOrderType: (orderType) =>
          updatePersistedState((prev) => ({ ...prev, orderType })),
        setOrderNotes: (orderNotes) =>
          updatePersistedState((prev) => ({ ...prev, orderNotes })),
        setCustomerName: (customerName) =>
          updatePersistedState((prev) => ({ ...prev, customerName })),
        addItem,
        updateQuantity,
        updateInstructions,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
