import type { Operation } from '../hooks/usePrices';
type Props = { operation: Operation; count?: number; onRetry: () => void };
export function OperationStatus({ operation, count = 0, onRetry }: Props) {
  const message = operation.status === 'inicial' ? 'Listo para comenzar. Completa el formulario y consulta los precios.'
    : operation.status === 'carga' ? 'Consultando precios… La solicitud está en curso.'
    : operation.status === 'error' ? operation.message
    : count ? `Consulta completada: ${count} ${count === 1 ? 'criptomoneda disponible' : 'criptomonedas disponibles'}.`
    : 'No se encontraron resultados. Prueba otro nombre o cambia el filtro.';
  return <><div className="status" data-state={operation.status === 'resultado' && !count ? 'vacio' : operation.status} role="status" aria-live="polite" aria-atomic="true">{message}</div>
    {operation.status === 'error' && <button className="secondary" onClick={onRetry}>Volver a intentar</button>}</>;
}
