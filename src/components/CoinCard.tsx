import { generatePath, Link } from 'react-router-dom';
import { coinDetailPath } from '../routes';
import { currency, type Coin } from '../data';
import { FavoriteButton } from './FavoriteButton';
type Props = { coin: Coin; price: number };
export function CoinCard({ coin, price }: Props) {
  return <article className={`coin-card ${coin.id}`}>
    <div className="coin-top"><span className="coin-icon" aria-hidden="true">{coin.icon}</span><span className="ticker">{coin.symbol}</span></div>
    <h3>{coin.name}</h3><p className="price">{currency.format(price)}</p><p className="price-label">Dólares estadounidenses · USD</p>
    <div className="card-actions"><Link to={generatePath(coinDetailPath, { id: coin.id })}>Ver detalle de {coin.name}</Link>
    <FavoriteButton coin={coin} /></div>
  </article>;
}
