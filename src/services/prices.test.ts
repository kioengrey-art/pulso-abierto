import { describe, expect, it, vi, afterEach } from 'vitest';
import { fetchPrices, parsePrices } from './prices';
import { querySchema } from '../schema';
afterEach(() => vi.unstubAllGlobals());
describe('validación del formulario', () => {
  it('recorta espacios y acepta opciones admitidas', () => {
    expect(querySchema.safeParse({search:'  BTC  ',group:'todas'})).toMatchObject({success:true,data:{search:'BTC'}});
  });
  it('rechaza texto vacío, corto y selección manipulada', () => {
    for (const search of ['   ', ' a ']) expect(querySchema.safeParse({search,group:'todas'}).success).toBe(false);
    expect(querySchema.safeParse({search:'bitcoin',group:'otra'}).success).toBe(false);
  });
});
describe('servicio de precios', () => {
  it('acepta tres monedas, respuestas vacías y parciales', () => {
    expect(parsePrices({bitcoin:{usd:1},ethereum:{usd:2},solana:{usd:3}}).solana?.usd).toBe(3);
    expect(parsePrices({})).toEqual({});
    expect(parsePrices({bitcoin:{usd:0}})).toEqual({bitcoin:{usd:0}});
  });
  it('rechaza formatos inesperados y precios inválidos', () => {
    for (const data of [null, [], {otra:{usd:2}}, {bitcoin:{usd:-1}}, {bitcoin:{usd:'1'}}, {bitcoin:{usd:NaN}}]) expect(() => parsePrices(data)).toThrow();
  });
  it('procesa JSON y transmite la señal de cancelación', async () => {
    const mock = vi.fn().mockResolvedValue({ok:true,json:async()=>({bitcoin:{usd:5}})});
    vi.stubGlobal('fetch',mock); const signal = new AbortController().signal;
    expect(await fetchPrices(signal)).toEqual({bitcoin:{usd:5}});
    expect(mock.mock.calls[0][1]).toEqual({signal});
  });
  it('explica los errores HTTP y los límites de consultas', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ok:false,status:429}));
    await expect(fetchPrices(new AbortController().signal)).rejects.toThrow('demasiadas');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ok:false,status:500}));
    await expect(fetchPrices(new AbortController().signal)).rejects.toThrow('HTTP 500');
  });
});
