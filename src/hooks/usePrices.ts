import { useCallback, useEffect, useRef, useState } from 'react';
import type { Prices } from '../data';
import { fetchPrices } from '../services/prices';
export type Operation =
  | { status: 'inicial' | 'carga' }
  | { status: 'resultado'; prices: Prices; receivedAt: string }
  | { status: 'error'; message: string };
export function usePrices() {
  const [operation, setOperation] = useState<Operation>({ status: 'inicial' });
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);
  const load = useCallback(async () => {
    active.current?.abort();
    const controller = new AbortController();
    active.current = controller;
    const timeout = window.setTimeout(() => controller.abort('timeout'), 15000);
    setOperation({ status: 'carga' });
    try {
      const prices = await fetchPrices(controller.signal);
      if (active.current === controller && !controller.signal.aborted) {
        setOperation({ status: 'resultado', prices, receivedAt: new Date().toLocaleString('es-CL') });
      }
    } catch (error: unknown) {
      if (active.current !== controller) return;
      if (controller.signal.aborted && controller.signal.reason !== 'timeout') return;
      const message = controller.signal.reason === 'timeout' ? 'La consulta superó los 15 segundos. Vuelve a intentar.'
        : error instanceof Error && !(error instanceof TypeError) ? error.message
        : 'No se pudo conectar con CoinGecko. Revisa tu conexión y vuelve a intentar.';
      setOperation({ status: 'error', message });
    } finally { window.clearTimeout(timeout); }
  }, []);
  return { operation, load };
}
