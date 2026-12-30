import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  STORE_CONFIG,
  MENU_PRODUCTS,
  StoreSettings,
  ProductItem,
  VibeModeId,
} from '../data/spot28Config';

const SETTINGS_STORAGE_KEY = 'dankery_store_settings_v3';
const PRODUCTS_STORAGE_KEY = 'dankery_menu_products_v3';
const STASH_STORAGE_KEY = 'dankery_stash_bag_v3';

export interface StashEntry {
  productId: string;
  quantity: number;
}

interface StoreContextValue {
  settings: StoreSettings;
  products: ProductItem[];
  activeVibe: VibeModeId;
  setActiveVibe: (vibe: VibeModeId) => void;
  stash: StashEntry[];
  stashOpen: boolean;
  setStashOpen: (open: boolean) => void;
  addToStash: (productId: string) => void;
  updateStashQty: (productId: string, delta: number) => void;
  removeFromStash: (productId: string) => void;
  clearStash: () => void;
  inspectedProduct: ProductItem | null;
  setInspectedProduct: (product: ProductItem | null) => void;
  updateSettings: (next: Partial<StoreSettings>) => void;
  setAllSettings: (next: StoreSettings) => void;
  addProduct: (product: ProductItem) => void;
  updateProduct: (id: string, patch: Partial<ProductItem>) => void;
  deleteProduct: (id: string) => void;
  moveProduct: (id: string, direction: 'up' | 'down') => void;
  replaceAllData: (payload: { settings?: StoreSettings; products?: ProductItem[] }) => void;
  resetToDefaults: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function loadSettings(): StoreSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return STORE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<StoreSettings>;
    return {
      ...STORE_CONFIG,
      ...parsed,
      address: {
        ...STORE_CONFIG.address,
        ...(parsed.address ?? {}),
      },
      socials: {
        ...STORE_CONFIG.socials,
        ...(parsed.socials ?? {}),
      },
      tradingHours:
        Array.isArray(parsed.tradingHours) && parsed.tradingHours.length > 0
          ? parsed.tradingHours
          : STORE_CONFIG.tradingHours,
    };
  } catch {
    return STORE_CONFIG;
  }
}

function loadProducts(): ProductItem[] {
  try {
    const raw = window.localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) return MENU_PRODUCTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return MENU_PRODUCTS;
  } catch {
    return MENU_PRODUCTS;
  }
}

function loadStash(): StashEntry[] {
  try {
    const raw = window.localStorage.getItem(STASH_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<StoreSettings>(loadSettings);
  const [products, setProducts] = useState<ProductItem[]>(loadProducts);
  const [activeVibe, setActiveVibe] = useState<VibeModeId>('all');
  const [stash, setStash] = useState<StashEntry[]>(loadStash);
  const [stashOpen, setStashOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore
    }
  }, [settings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STASH_STORAGE_KEY, JSON.stringify(stash));
    } catch {
      // Ignore
    }
  }, [stash]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === SETTINGS_STORAGE_KEY) setSettings(loadSettings());
      if (e.key === PRODUCTS_STORAGE_KEY) setProducts(loadProducts());
      if (e.key === STASH_STORAGE_KEY) setStash(loadStash());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const addToStash = useCallback((productId: string) => {
    setStash((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  }, []);

  const updateStashQty = useCallback((productId: string, delta: number) => {
    setStash((prev) =>
      prev
        .map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeFromStash = useCallback((productId: string) => {
    setStash((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clearStash = useCallback(() => {
    setStash([]);
  }, []);

  const updateSettings = useCallback((next: Partial<StoreSettings>) => {
    setSettings((prev) => ({ ...prev, ...next }));
  }, []);

  const setAllSettings = useCallback((next: StoreSettings) => {
    setSettings(next);
  }, []);

  const addProduct = useCallback((product: ProductItem) => {
    setProducts((prev) => [product, ...prev]);
  }, []);

  const updateProduct = useCallback((id: string, patch: Partial<ProductItem>) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const moveProduct = useCallback((id: string, direction: 'up' | 'down') => {
    setProducts((prev) => {
      const index = prev.findIndex((item) => item.id === id);
      if (index === -1) return prev;
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, moved);
      return copy;
    });
  }, []);

  const replaceAllData = useCallback(
    (payload: { settings?: StoreSettings; products?: ProductItem[] }) => {
      if (payload.settings) setSettings({ ...STORE_CONFIG, ...payload.settings });
      if (Array.isArray(payload.products)) setProducts(payload.products);
    },
    []
  );

  const resetToDefaults = useCallback(() => {
    setSettings(STORE_CONFIG);
    setProducts(MENU_PRODUCTS);
    try {
      window.localStorage.removeItem(SETTINGS_STORAGE_KEY);
      window.localStorage.removeItem(PRODUCTS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return (
    <StoreContext.Provider
      value={{
        settings,
        products,
        activeVibe,
        setActiveVibe,
        stash,
        stashOpen,
        setStashOpen,
        addToStash,
        updateStashQty,
        removeFromStash,
        clearStash,
        inspectedProduct,
        setInspectedProduct,
        updateSettings,
        setAllSettings,
        addProduct,
        updateProduct,
        deleteProduct,
        moveProduct,
        replaceAllData,
        resetToDefaults,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
