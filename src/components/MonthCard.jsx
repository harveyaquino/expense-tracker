import { useMemo } from 'react';

const MONTH_NAMES = [
  'Enero','Febrero','Marzo','Abril','Mayo','Junio',
  'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'
];

export default function MonthCard({ expenses }) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

  const monthlyTotal = useMemo(() => {
    return expenses
      .filter(e => {
        const d = new Date(e.fecha);
        return d.getFullYear() === currentYear && d.getMonth() === currentMonth;
      })
      .reduce((sum, e) => sum + parseFloat(e.monto), 0);
  }, [expenses, currentYear, currentMonth]);

  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const prevMonthTotal = useMemo(() => {
    return expenses
      .filter(e => {
        const d = new Date(e.fecha);
        return d.getFullYear() === prevYear && d.getMonth() === prevMonth;
      })
      .reduce((sum, e) => sum + parseFloat(e.monto), 0);
  }, [expenses, prevYear, prevMonth]);

  const diff = prevMonthTotal > 0 ? ((monthlyTotal - prevMonthTotal) / prevMonthTotal) * 100 : null;
  const isUp = diff !== null && diff > 0;

  const currentMonthExpenses = expenses.filter(e => {
    const d = new Date(e.fecha);
    return d.getFullYear() === currentYear && d.getMonth() === currentMonth;
  });

  const categoryBreakdown = currentMonthExpenses.reduce((acc, e) => {
    acc[e.categoria] = (acc[e.categoria] || 0) + parseFloat(e.monto);
    return acc;
  }, {});

  const topCategory = Object.entries(categoryBreakdown).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="month-card">
      <div className="month-card-glow" />
      <div className="month-card-header">
        <div>
          <p className="month-label">Total este mes</p>
          <p className="month-name">{MONTH_NAMES[currentMonth]} {currentYear}</p>
        </div>
        {diff !== null && (
          <span className={`diff-badge ${isUp ? 'diff-badge--up' : 'diff-badge--down'}`}>
            {isUp ? '↑' : '↓'} {Math.abs(diff).toFixed(1)}%
          </span>
        )}
      </div>

      <div className="month-amount">
        <span className="currency">S/.</span>
        <span className="amount-int">{Math.floor(monthlyTotal).toLocaleString()}</span>
        <span className="amount-dec">.{(monthlyTotal % 1).toFixed(2).slice(2)}</span>
      </div>

      <div className="month-meta">
        <div className="meta-item">
          <span className="meta-label">Transacciones</span>
          <span className="meta-value">{currentMonthExpenses.length}</span>
        </div>
        {topCategory && (
          <div className="meta-item">
            <span className="meta-label">Mayor gasto</span>
            <span className="meta-value meta-cat">{topCategory[0]}</span>
          </div>
        )}
        {prevMonthTotal > 0 && (
          <div className="meta-item">
            <span className="meta-label">Mes anterior</span>
            <span className="meta-value">S/. {prevMonthTotal.toLocaleString('es-PE', { minimumFractionDigits: 2 })}</span>
          </div>
        )}
      </div>
    </div>
  );
}
