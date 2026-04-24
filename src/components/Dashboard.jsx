import { useMemo } from 'react';
import MonthCard from './MonthCard';
import { CAT_ICONS } from './ExpenseForm';

export default function Dashboard({ expenses, onTabChange }) {
  const now = new Date();

  const allTimeTotal = useMemo(() =>
    expenses.reduce((s, e) => s + parseFloat(e.monto), 0), [expenses]);

  const categoryBreakdown = useMemo(() => {
    const map = expenses.reduce((acc, e) => {
      acc[e.categoria] = (acc[e.categoria] || 0) + parseFloat(e.monto);
      return acc;
    }, {});
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [expenses]);

  const recentExpenses = expenses.slice(0, 5);

  return (
    <div className="dashboard">
      <div className="dashboard-top">
        <MonthCard expenses={expenses} />

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">📊</span>
            <div>
              <p className="stat-label">Total acumulado</p>
              <p className="stat-value">S/. {allTimeTotal.toLocaleString('es-PE', { minimumFractionDigits: 2 })}</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🧾</span>
            <div>
              <p className="stat-label">Total registros</p>
              <p className="stat-value">{expenses.length}</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📈</span>
            <div>
              <p className="stat-label">Promedio por gasto</p>
              <p className="stat-value">
                S/. {expenses.length > 0 ? (allTimeTotal / expenses.length).toLocaleString('es-PE', { minimumFractionDigits: 2 }) : '0.00'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-bottom">
        {categoryBreakdown.length > 0 && (
          <div className="cat-breakdown-card">
            <h3 className="section-title">Por categoría</h3>
            <div className="cat-bars">
              {categoryBreakdown.map(([cat, total]) => {
                const pct = allTimeTotal > 0 ? (total / allTimeTotal) * 100 : 0;
                return (
                  <div key={cat} className="cat-bar-row">
                    <div className="cat-bar-label">
                      <span>{CAT_ICONS[cat] || '📦'} {cat}</span>
                      <span className="cat-bar-amount">S/. {total.toLocaleString('es-PE', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="cat-bar-track">
                      <div className="cat-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="cat-bar-pct">{pct.toFixed(1)}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="recent-card">
          <h3 className="section-title">Últimos movimientos</h3>
          {recentExpenses.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">💡</span>
              <p>Aún no hay gastos registrados</p>
              <button className="cta-link" onClick={() => onTabChange('nuevo')}>Registrar primer gasto →</button>
            </div>
          ) : (
            <ul className="recent-list">
              {recentExpenses.map(e => (
                <li key={e.id} className="recent-item">
                  <span className="recent-icon">{CAT_ICONS[e.categoria] || '📦'}</span>
                  <div className="recent-info">
                    <span className="recent-concepto">{e.concepto}</span>
                    <span className="recent-fecha">{e.fecha}</span>
                  </div>
                  <span className="recent-monto">S/. {parseFloat(e.monto).toLocaleString('es-PE', { minimumFractionDigits: 2 })}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
