// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { App } from './App';
import { useFavorites } from './store/favorites';

const prices = { bitcoin: { usd: 100 }, ethereum: { usd: 20 }, solana: { usd: 5 } };
const success = () => new Response(JSON.stringify(prices));
const favorite = () => screen.getByRole('button', { name: 'Favorito: Bitcoin' });

function openApp() {
  render(<MemoryRouter><App /></MemoryRouter>);
  return userEvent.setup();
}

beforeEach(() => {
  useFavorites.setState({ favoriteIds: [] });
  localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('sincroniza la marca entre listado y detalle', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => success()));
  const user = openApp();
  await user.click(screen.getByRole('button', { name: 'Consultar precios' }));
  await user.click(await screen.findByRole('button', { name: 'Favorito: Bitcoin' }));
  expect(favorite().getAttribute('aria-pressed')).toBe('true');
  await user.click(screen.getByRole('link', { name: 'Ver detalle de Bitcoin' }));
  expect(favorite().getAttribute('aria-pressed')).toBe('true');
  await user.click(favorite());
  expect(favorite().getAttribute('aria-pressed')).toBe('false');
  await user.click(screen.getByRole('link', { name: /volver a la consulta/i }));
  await user.click(screen.getByRole('button', { name: 'Consultar precios' }));
  expect((await screen.findByRole('button', { name: 'Favorito: Bitcoin' }))
    .getAttribute('aria-pressed')).toBe('false');
});

it('muestra carga y después el resultado', async () => {
  let resolveFetch!: (response: Response) => void;
  vi.stubGlobal('fetch', vi.fn(() => new Promise<Response>((resolve) => {
    resolveFetch = resolve;
  })));
  const user = openApp();
  await user.click(screen.getByRole('button', { name: 'Consultar precios' }));
  expect(screen.getByRole('status').textContent).toContain('Consultando precios');
  await act(async () => resolveFetch(success()));
  expect(screen.getByRole('status').textContent).toContain('3 criptomonedas disponibles');
});

it('explica el error HTTP y recupera los resultados al reintentar', async () => {
  vi.stubGlobal('fetch', vi.fn()
    .mockResolvedValueOnce(new Response(null, { status: 500 }))
    .mockResolvedValueOnce(success()));
  const user = openApp();
  await user.click(screen.getByRole('button', { name: 'Consultar precios' }));
  const retry = await screen.findByRole('button', { name: 'Volver a intentar' });
  expect(screen.getByRole('status').textContent).toContain('CoinGecko no pudo responder (HTTP 500)');
  await user.click(retry);
  expect(await screen.findByRole('heading', { name: 'Bitcoin' })).toBeTruthy();
});

it('rehidrata las marcas y las desmarcas guardadas', async () => {
  const storageKey = 'pulso-abierto-favorites';
  useFavorites.getState().toggleFavorite('bitcoin');
  const marked = localStorage.getItem(storageKey)!;
  expect(JSON.parse(marked).state).toEqual({ favoriteIds: ['bitcoin'] });
  useFavorites.setState({ favoriteIds: [] });
  localStorage.setItem(storageKey, marked);
  await useFavorites.persist.rehydrate();
  expect(useFavorites.getState().favoriteIds).toEqual(['bitcoin']);

  useFavorites.getState().toggleFavorite('bitcoin');
  const unmarked = localStorage.getItem(storageKey)!;
  expect(JSON.parse(unmarked).state).toEqual({ favoriteIds: [] });

  // Desajusta la memoria y vuelve a cargar el último valor guardado.
  useFavorites.setState({ favoriteIds: ['bitcoin'] });
  localStorage.setItem(storageKey, unmarked);
  await useFavorites.persist.rehydrate();
  expect(useFavorites.getState().favoriteIds).toEqual([]);
});
