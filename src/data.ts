export const coins = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', icon: '₿', description: 'Red descentralizada para transferir valor. Su unidad nativa es BTC.' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', icon: '◇', description: 'Red que permite ejecutar contratos inteligentes. ETH es su unidad nativa.' },
  { id: 'solana', name: 'Solana', symbol: 'SOL', icon: '≋', description: 'Red para aplicaciones y transferencias digitales. Su unidad nativa es SOL.' },
] as const;
export type Coin = (typeof coins)[number];
export type CoinId = Coin['id'];
export type Prices = Partial<Record<CoinId, { usd: number }>>;
export const currency = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
