import { useState, useMemo } from 'react';
import { CATEGORIAS, CAT_ICONS } from './ExpenseForm';

const MONTH_NAMES = [
  'Enero','Febrero','Marzo','Abril','Mayo','Junio',
  'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'
];

export default function ExpenseTable({ expenses, onDelete }) {
  const [filterCat, setFilterCat] = useState('Todas');
  const [filterMonth, setFilterMonth] = useState('');
  const [search, setSearch] = useState('');
  const [sortDir, setSortDir] = useState('desc');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = useMemo(() => {
    return expenses
      .filter(e => {
        const matchCat = filterCat === 'Todas' || e.categoria === filterCat;
        const matchSearch = !search || e.concepto.toLowerCase().includes(search.toLowerCase());
        const matchMonth = !filterMonth || e.fecha.slice(0, 7) === filterMonth;
        return matchCat && matchSearch && matchMonth;
      })
      .sort((a, b) => {
        const diff = new Date(a.fecha) - new Date(b.fecha);
        return sortDir === 'desc' ? -diff : diff;
      });
  }, [expenses, filterCat, search, filterMonth, sortDir]);

  const total = filtered.reduce((s, e) => s + parseFloat(e.monto), 0);

  const handleDelete = (id) => {
    if (confirmDelete === id) {
      onDelete(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr + 'T00:00:00');
    return `${d.getDate()} ${MONTH_NAMES[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;
  };

  return (
    <div className="table-card">
      <div className="table-header">
        <div>
          <h2 className="form-title">Historial de Gastos</h2>
          <p className="form-subtitle">{filtered.length} registros · Total: S/. {total.toLocaleString('es-PE', { minimumFractionDigits: 2 })}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <input
          className="filter-search"
          type="text"
          placeholder="Buscar concepto..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <input
          className="filter-month"
          type="month"
          value={filterMonth}
          onChange={e => setFilterMonth(e.target.value)}
        />
        <button
          className="sort-btn"
          onClick={() => setSortDir(d => d === 'desc' ? 'asc' : 'desc')}
          title="Ordenar por fecha"
        >
          {sortDir === 'desc' ? '↓ Recientes' : '↑ Antiguos'}
        </button>
      </div>

      {/* Category filter */}
      <div className="cat-filter-row">
        {['Todas', ...CATEGORIAS].map(cat => (
          <button
            key={cat}
            className={`cat-filter-chip ${filterCat === cat ? 'cat-filter-chip--active' : ''}`}
            onClick={() => setFilterCat(cat)}
          >
            {cat !== 'Todas' && <span>{CAT_ICONS[cat]}</span>}
            {cat}
          </button>
        ))}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <p>No hay gastos con los filtros actuales</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Concepto</th>
                <th>Categoría</th>
                <th>Fecha</th>
                <th className="col-amount">Monto</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.id} className="table-row">
                  <td className="td-concepto">{e.concepto}</td>
                  <td>
                    <span className="cat-badge">
                      {CAT_ICONS[e.categoria]} {e.categoria}
                    </span>
                  </td>
                  <td className="td-fecha">{formatDate(e.fecha)}</td>
                  <td className="td-monto">S/. {parseFloat(e.monto).toLocaleString('es-PE', { minimumFractionDigits: 2 })}</td>
                  <td>
                    <button
                      className={`delete-btn ${confirmDelete === e.id ? 'delete-btn--confirm' : ''}`}
                      onClick={() => handleDelete(e.id)}
                      title={confirmDelete === e.id ? 'Clic para confirmar' : 'Eliminar'}
                    >
                      {confirmDelete === e.id ? '¿Eliminar?' : '✕'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
