import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  EMPTY_CUSTOMER_DETAILS,
  type OrderCustomerDetails,
  type OrderItem,
} from '../utils/whatsappOrder';

const STORAGE_KEY = 'prana_whatsapp_order_v1';
const WINDOW_NAME_PREFIX = 'PRANA_ORDER_STATE:';

interface StoredOrderState {
  items: OrderItem[];
  customer: OrderCustomerDetails;
}

function parseStoredPayload(raw: string | null): StoredOrderState {
  if (!raw) {
    return { items: [], customer: EMPTY_CUSTOMER_DETAILS };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<StoredOrderState>;
    const items = Array.isArray(parsed.items)
      ? parsed.items.filter(
          (entry): entry is OrderItem =>
            Boolean(entry) &&
            typeof entry.key === 'string' &&
            typeof entry.id === 'string' &&
            typeof entry.name === 'string' &&
            typeof entry.category === 'string' &&
            typeof entry.variantSummary === 'string' &&
            (entry.imageSrc === undefined ||
              typeof entry.imageSrc === 'string') &&
            (entry.imageAlt === undefined ||
              typeof entry.imageAlt === 'string') &&
            typeof entry.quantity === 'number' &&
            entry.quantity > 0,
        )
      : [];

    const customer: OrderCustomerDetails = {
      fullName:
        typeof parsed.customer?.fullName === 'string'
          ? parsed.customer.fullName
          : '',
      phone:
        typeof parsed.customer?.phone === 'string' ? parsed.customer.phone : '',
      deliveryAddress:
        typeof parsed.customer?.deliveryAddress === 'string'
          ? parsed.customer.deliveryAddress
          : '',
      note:
        typeof parsed.customer?.note === 'string' ? parsed.customer.note : '',
    };

    return { items, customer };
  } catch {
    return { items: [], customer: EMPTY_CUSTOMER_DETAILS };
  }
}

function readStoredOrder(): StoredOrderState {
  if (typeof window === 'undefined') {
    return { items: [], customer: EMPTY_CUSTOMER_DETAILS };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return parseStoredPayload(raw);
    }
  } catch {
    // Ignore storage access restrictions under file:// or private browsing
  }

  try {
    if (
      typeof window.name === 'string' &&
      window.name.startsWith(WINDOW_NAME_PREFIX)
    ) {
      return parseStoredPayload(window.name.slice(WINDOW_NAME_PREFIX.length));
    }
  } catch {
    // Ignore window.name parse issues cleanly
  }

  return { items: [], customer: EMPTY_CUSTOMER_DETAILS };
}

export interface AddOrderItemInput {
  id: string;
  name: string;
  category: string;
  variantSummary: string;
  imageSrc?: string;
  imageAlt?: string;
  quantity?: number;
}

interface OrderContextValue {
  items: OrderItem[];
  customer: OrderCustomerDetails;
  totalItems: number;
  drawerOpen: boolean;
  recentlyAddedKey: string | null;
  addItem: (
    item: AddOrderItemInput,
    options?: { openDrawer?: boolean },
  ) => string;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearOrder: () => void;
  updateCustomer: (partial: Partial<OrderCustomerDetails>) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => readStoredOrder(), []);
  const [items, setItems] = useState<OrderItem[]>(initial.items);
  const [customer, setCustomer] = useState<OrderCustomerDetails>(initial.customer);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [recentlyAddedKey, setRecentlyAddedKey] = useState<string | null>(null);

  useEffect(() => {
    const serialized = JSON.stringify({ items, customer } satisfies StoredOrderState);
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore storage quota or private-mode restrictions cleanly
    }
    try {
      window.name = `${WINDOW_NAME_PREFIX}${serialized}`;
    } catch {
      // Ignore window.name assignment restrictions cleanly
    }
  }, [items, customer]);

  useEffect(() => {
    if (!recentlyAddedKey) {
      return;
    }
    const timer = window.setTimeout(() => {
      setRecentlyAddedKey(null);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [recentlyAddedKey]);

  const addItem = useCallback(
    (input: AddOrderItemInput, options?: { openDrawer?: boolean }): string => {
      const normalizedSpec = input.variantSummary.trim();
      const key = `${input.id}::${normalizedSpec.toLowerCase()}`;
      const increment = Math.max(1, input.quantity ?? 1);

      setItems((prev) => {
        const existingIndex = prev.findIndex((entry) => entry.key === key);
        if (existingIndex >= 0) {
          return prev.map((entry, idx) =>
            idx === existingIndex
              ? {
                  ...entry,
                  imageSrc: input.imageSrc ?? entry.imageSrc,
                  imageAlt: input.imageAlt ?? entry.imageAlt,
                  quantity: entry.quantity + increment,
                }
              : entry,
          );
        }
        return [
          ...prev,
          {
            key,
            id: input.id,
            name: input.name,
            category: input.category,
            variantSummary: normalizedSpec,
            imageSrc: input.imageSrc,
            imageAlt: input.imageAlt,
            quantity: increment,
          },
        ];
      });

      setRecentlyAddedKey(key);
      if (options?.openDrawer) {
        setDrawerOpen(true);
      }

      return key;
    },
    [],
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item)),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearOrder = useCallback(() => {
    setItems([]);
  }, []);

  const updateCustomer = useCallback((partial: Partial<OrderCustomerDetails>) => {
    setCustomer((prev) => ({ ...prev, ...partial }));
  }, []);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setDrawerOpen((prev) => !prev), []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const value = useMemo<OrderContextValue>(
    () => ({
      items,
      customer,
      totalItems,
      drawerOpen,
      recentlyAddedKey,
      addItem,
      updateQuantity,
      removeItem,
      clearOrder,
      updateCustomer,
      openDrawer,
      closeDrawer,
      toggleDrawer,
    }),
    [
      items,
      customer,
      totalItems,
      drawerOpen,
      recentlyAddedKey,
      addItem,
      updateQuantity,
      removeItem,
      clearOrder,
      updateCustomer,
      openDrawer,
      closeDrawer,
      toggleDrawer,
    ],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error('useOrder must be used inside OrderProvider');
  }
  return ctx;
}
