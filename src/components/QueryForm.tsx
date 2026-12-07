import { useState, type FormEvent } from 'react';
import { querySchema, type Query } from '../schema';
type Props = { onQuery: (query: Query) => void; loading: boolean };
export function QueryForm({ onQuery, loading }: Props) {
  const [search, setSearch] = useState('todas');
  const [group, setGroup] = useState('todas');
  const [errors, setErrors] = useState<Record<string, string>>({});
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = querySchema.safeParse({ search, group });
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map(issue => [String(issue.path[0]), issue.message])));
      return;
    }
    setErrors({}); setSearch(result.data.search); onQuery(result.data);
  }
  return <form onSubmit={submit} noValidate>
    <div className="field"><label htmlFor="search">Nombre o símbolo</label>
      <input id="search" value={search} onChange={e => setSearch(e.target.value)} aria-invalid={!!errors.search} aria-describedby="search-help search-error" />
      <small id="search-help">Ejemplo: bitcoin, ETH o todas.</small>
      <span id="search-error" className="field-error" role={errors.search ? 'alert' : undefined}>{errors.search}</span>
    </div>
    <div className="field"><label htmlFor="group">Mostrar</label>
      <select id="group" value={group} onChange={e => setGroup(e.target.value)} aria-invalid={!!errors.group} aria-describedby="group-error"><option value="todas">Todas</option><option value="marcadas">Solo marcadas</option></select>
      <span id="group-error" className="field-error" role={errors.group ? 'alert' : undefined}>{errors.group}</span>
    </div>
    <button type="submit">{loading ? 'Consultar de nuevo' : 'Consultar precios'} <span aria-hidden="true">↗</span></button>
  </form>;
}
