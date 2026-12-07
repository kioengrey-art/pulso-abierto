import { coins, type Prices } from '../data';
const API_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
export function parsePrices(data: unknown): Prices {
  if (!isObject(data)) throw new Error('El servicio devolvió un formato inesperado.');
  const prices: Prices = {};
  for (const coin of coins) {
    const value = data[coin.id];
    if (value === undefined) continue;
    if (!isObject(value) || typeof value.usd !== 'number' || !Number.isFinite(value.usd) || value.usd < 0) {
      throw new Error('El servicio devolvió un precio no válido.');
    }
    prices[coin.id] = { usd: value.usd };
  }
  if (!Object.keys(prices).length && Object.keys(data).length) throw new Error('La respuesta no contiene las criptomonedas esperadas.');
  return prices;
}
export async function fetchPrices(signal: AbortSignal): Promise<Prices> {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    if (response.status === 429) throw new Error('CoinGecko recibió demasiadas consultas. Espera un momento y vuelve a intentar.');
    throw new Error(`CoinGecko no pudo responder (HTTP ${response.status}). Vuelve a intentar más tarde.`);
  }
  const data: unknown = await response.json();
  return parsePrices(data);
}
