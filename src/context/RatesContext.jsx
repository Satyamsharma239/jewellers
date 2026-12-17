import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const RatesContext = createContext(null);

const FALLBACK_RATES = {
  city: 'Varanasi',
  state: 'Uttar Pradesh',
  currency: 'INR',
  unit: 'per gram',
  date: '2026-12-17',
  updatedAt: '2026-12-17T13:53:37.071Z',
  source: 'Varanasi Bullion Reference (UP)',
  gold24k: 12779,
  gold22k: 11714,
  gold18k: 9584,
  silver999: 165,
  changePct: {
    gold24k: -0.09,
    gold22k: -0.09,
    gold18k: -0.09,
    silver999: 0,
  },
};

export function RatesProvider({ children }) {
  const [rates, setRates] = useState(FALLBACK_RATES);
  const [refreshing, setRefreshing] = useState(false);

  const loadRates = useCallback(async (forceLive = false) => {
    setRefreshing(true);
    try {
      try {
        const apiUrl = forceLive ? `/api/rates?t=${Date.now()}` : '/api/rates';
        const liveRes = await fetch(apiUrl);
        if (liveRes.ok) {
          const data = await liveRes.json();
          if (data?.gold24k && data?.gold22k) {
            setRates(data);
            return;
          }
        }
      } catch {
        // Fallback cleanly to daily static rates.json
      }

      try {
        const staticRes = await fetch(`/data/rates.json?t=${Date.now()}`);
        if (staticRes.ok) {
          const data = await staticRes.json();
          if (data?.gold24k && data?.gold22k) {
            setRates(data);
          }
        }
      } catch {
        // Keep bundled Varanasi fallback
      }
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadRates(false);
  }, [loadRates]);

  return (
    <RatesContext.Provider
      value={{
        rates,
        refreshing,
        refreshRates: () => loadRates(true),
      }}
    >
      {children}
    </RatesContext.Provider>
  );
}

export function useRates() {
  const ctx = useContext(RatesContext);
  if (!ctx) throw new Error('useRates must be used inside RatesProvider');
  return ctx;
}
