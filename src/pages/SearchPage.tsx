import { useState } from 'react';
import { coins } from '../data';
import type { Query } from '../schema';
import { usePrices } from '../hooks/usePrices';
import { QueryForm } from '../components/QueryForm';
import { OperationStatus } from '../components/OperationStatus';
import { CoinList } from '../components/CoinList';
import { useFavorites } from '../store/favorites';
export function SearchPage() {
  const { operation, load } = usePrices();
  const [query, setQuery] = useState<Query>({ search: 'todas', group: 'todas' });
  const marked = useFavorites((state) => state.favoriteIds);
  const term = query.search.toLocaleLowerCase('es');
  const visible = operation.status === 'resultado' ? coins.filter(coin => operation.prices[coin.id]
    && (term === 'todas' || coin.name.toLowerCase().includes(term) || coin.symbol.toLowerCase().includes(term))
    && (query.group === 'todas' || marked.includes(coin.id))) : [];
  return <><section className="intro"><p className="eyebrow">MERCADO EN UN VISTAZO</p><h1>El pulso de las<br/>criptomonedas.</h1><p className="intro-text">Consulta Bitcoin, Ethereum y Solana. Explora sus precios y marca las monedas que quieres seguir.</p></section>
    <section className="dashboard" aria-labelledby="query-title"><div className="section-heading"><h2 id="query-title">Consulta de precios</h2><span className="currency-tag">Moneda de referencia · USD</span></div>
      <QueryForm loading={operation.status === 'carga'} onQuery={value => { setQuery(value); void load(); }} />
      <div aria-busy={operation.status === 'carga'}><OperationStatus operation={operation} count={visible.length} onRetry={() => void load()} />
      {operation.status === 'resultado' && <><CoinList coins={visible} prices={operation.prices} /><p className="updated">Consulta recibida: {operation.receivedAt} · {marked.length} favoritas.</p>{Object.keys(operation.prices).length < 3 && <p>CoinGecko no devolvió las tres criptomonedas en esta consulta.</p>}</>}</div>
    </section><p className="info">Fuente: CoinGecko. Los precios pueden cambiar entre consultas.</p></>;
}
