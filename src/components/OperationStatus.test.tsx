import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { OperationStatus } from './OperationStatus';
describe('comunicación de estados', () => {
  it('distingue inicio, carga, resultado y ausencia de datos', () => {
    const render = (status: 'inicial' | 'carga') => renderToStaticMarkup(<OperationStatus operation={{status}} onRetry={()=>{}}/>);
    expect(render('inicial')).toContain('Listo para comenzar');
    expect(render('carga')).toContain('Consultando precios');
    const operation = {status:'resultado' as const,prices:{},receivedAt:'prueba'};
    expect(renderToStaticMarkup(<OperationStatus operation={operation} count={3} onRetry={()=>{}}/>)).toContain('3 criptomonedas disponibles');
    expect(renderToStaticMarkup(<OperationStatus operation={operation} count={0} onRetry={()=>{}}/>)).toContain('No se encontraron resultados');
  });
  it('muestra el error y ofrece un botón de reintento', () => {
    const html = renderToStaticMarkup(<OperationStatus operation={{status:'error',message:'Error de conexión'}} onRetry={()=>{}}/>);
    expect(html).toContain('Error de conexión'); expect(html).toContain('Volver a intentar');
    expect(html).toContain('role="status"');
  });
});
