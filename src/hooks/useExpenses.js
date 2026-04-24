import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'vc_expenses';

const generateId = () => `exp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

export function useExpenses() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = useCallback((data) => {
    const expense = { ...data, id: generateId(), createdAt: new Date().toISOString() };
    setExpenses(prev => [expense, ...prev]);
    return expense;
  }, []);

  const deleteExpense = useCallback((id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  }, []);

  const getMonthlyTotal = useCallback((year, month) => {
    return expenses
      .filter(e => {
        const d = new Date(e.fecha);
        return d.getFullYear() === year && d.getMonth() === month;
      })
      .reduce((sum, e) => sum + parseFloat(e.monto), 0);
  }, [expenses]);

  const getTotalByCategory = useCallback(() => {
    return expenses.reduce((acc, e) => {
      acc[e.categoria] = (acc[e.categoria] || 0) + parseFloat(e.monto);
      return acc;
    }, {});
  }, [expenses]);

  return { expenses, addExpense, deleteExpense, getMonthlyTotal, getTotalByCategory };
}
