import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { coins, currency } from '../data';
import { usePrices } from '../hooks/usePrices';
import { OperationStatus } from '../components/OperationStatus';
import { FavoriteButton } from '../components/FavoriteButton';
export function DetailPage() {
  const { id } = useParams();
  const coin = coins.find(item => item.id === id);
  const { operation, load } = usePrices();
  useEffect(() => { if (coin) void load(); }, [coin, load]);
  if (!coin) return <section className="intro"><h1>Criptomoneda no encontrada</h1><p>El identificador solicitado no corresponde a Bitcoin, Ethereum o Solana.</p><Link to="/">Volver a la consulta</Link></section>;
  const price = operation.status === 'resultado' ? operation.prices[coin.id] : undefined;
  return <section className="intro detail"><Link to="/">← Volver a la consulta</Link><p className="eyebrow">DETALLE · {coin.symbol}</p><h1>{coin.name}</h1><p className="intro-text">{coin.description}</p><FavoriteButton coin={coin} /><div className="dashboard" aria-busy={operation.status === 'carga'}><h2>Precio en USD</h2><OperationStatus operation={operation} count={price ? 1 : 0} onRetry={() => void load()} />{price && <p className="price">{currency.format(price.usd)}</p>}{operation.status === 'resultado' && <p className="updated">Consulta recibida: {operation.receivedAt}</p>}</div></section>;
}
