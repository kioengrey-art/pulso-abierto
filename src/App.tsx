import { coinDetailPath } from './routes';
import { Link, Route, Routes } from 'react-router-dom';
import { SearchPage } from './pages/SearchPage';
import { DetailPage } from './pages/DetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
export function App() { return <><a className="skip-link" href="#contenido">Saltar al contenido</a><header className="site-header wrap"><Link className="brand" to="/"><span className="brand-mark" aria-hidden="true">∿</span>Pulso Abierto</Link><span className="header-note">Información clara para seguir el mercado</span></header><main id="contenido" className="wrap" tabIndex={-1}><Routes><Route path="/" element={<SearchPage />} /><Route path={coinDetailPath} element={<DetailPage />} /><Route path="*" element={<NotFoundPage />} /></Routes></main><footer className="wrap"><p>Pulso Abierto · Programación Web · Módulo 3</p><p>Datos proporcionados por <a href="https://www.coingecko.com/">CoinGecko</a></p></footer></>; }
