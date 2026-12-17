import { createContext, useContext, useEffect, useState } from 'react';

const TrayContext = createContext(null);
const STORAGE_KEY = 'akshat_showroom_tray_v2';

function normalizeStored(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((entry) => {
      if (typeof entry === 'string') return { slug: entry, note: '' };
      if (entry && typeof entry.slug === 'string') {
        return { slug: entry.slug, note: entry.note || '' };
      }
      return null;
    })
    .filter(Boolean);
}

export function TrayProvider({ children }) {
  const [trayItems, setTrayItems] = useState(() => {
    try {
      const saved =
        window.localStorage.getItem(STORAGE_KEY) ||
        window.localStorage.getItem('akshat_showroom_tray_v1');
      return saved ? normalizeStored(JSON.parse(saved)) : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trayItems));
    } catch {
      // Ignore storage quota issues in private browsing
    }
  }, [trayItems]);

  const hasInTray = (slug) => trayItems.some((item) => item.slug === slug);

  const toggleTrayItem = (slug, note = '') => {
    setTrayItems((prev) => {
      const exists = prev.some((item) => item.slug === slug);
      if (exists) {
        return prev.filter((item) => item.slug !== slug);
      }
      return [...prev, { slug, note }];
    });
  };

  const upsertTrayItem = (slug, note = '') => {
    setTrayItems((prev) => {
      const idx = prev.findIndex((item) => item.slug === slug);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { slug, note };
        return next;
      }
      return [...prev, { slug, note }];
    });
  };

  const removeTrayItem = (slug) => {
    setTrayItems((prev) => prev.filter((item) => item.slug !== slug));
  };

  const clearTray = () => setTrayItems([]);

  return (
    <TrayContext.Provider
      value={{
        trayItems,
        traySlugs: trayItems.map((i) => i.slug),
        drawerOpen,
        setDrawerOpen,
        toggleTrayItem,
        upsertTrayItem,
        removeTrayItem,
        clearTray,
        hasInTray,
      }}
    >
      {children}
    </TrayContext.Provider>
  );
}

export function useTray() {
  const ctx = useContext(TrayContext);
  if (!ctx) throw new Error('useTray must be used inside TrayProvider');
  return ctx;
}
