import type { Coin, Prices } from '../data';
import { CoinCard } from './CoinCard';

type Props = { coins: readonly Coin[]; prices: Prices };

export function CoinList({ coins, prices }: Props) {
  return <div className="cards">{coins.map((coin) =>
    <CoinCard key={coin.id} coin={coin} price={prices[coin.id]!.usd} />,
  )}</div>;
}
