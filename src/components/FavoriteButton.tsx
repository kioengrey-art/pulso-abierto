import type { Coin } from '../data';
import { useFavorites } from '../store/favorites';

export function FavoriteButton({ coin }: { coin: Coin }) {
  const marked = useFavorites((state) => state.favoriteIds.includes(coin.id));
  const toggleFavorite = useFavorites((state) => state.toggleFavorite);

  return (
    <button
      type="button"
      className="secondary"
      aria-label={`Favorito: ${coin.name}`}
      aria-pressed={marked}
      onClick={() => toggleFavorite(coin.id)}
    >
      {marked ? '★ Marcada' : '☆ Marcar'}
    </button>
  );
}
