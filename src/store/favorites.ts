import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CoinId } from '../data';

type Favorites = {
  favoriteIds: CoinId[];
  toggleFavorite: (id: CoinId) => void;
};

export const useFavorites = create<Favorites>()(
  persist(
    (set) => ({
      favoriteIds: [],
      toggleFavorite: (id) => set(({ favoriteIds }) => ({
        favoriteIds: favoriteIds.includes(id)
          ? favoriteIds.filter((favorite) => favorite !== id)
          : [...favoriteIds, id],
      })),
    }),
    {
      name: 'pulso-abierto-favorites',
      partialize: ({ favoriteIds }) => ({ favoriteIds }),
    },
  ),
);
