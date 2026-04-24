import { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import ExpenseTable from './components/ExpenseTable';
import { useExpenses } from './hooks/useExpenses';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { expenses, addExpense, deleteExpense } = useExpenses();

  const handleAdd = (data) => {
    addExpense(data);
    setActiveTab('historial');
  };

  return (
    <div className="app">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main">
        {activeTab === 'dashboard' && (
          <Dashboard expenses={expenses} onTabChange={setActiveTab} />
        )}
        {activeTab === 'nuevo' && (
          <ExpenseForm onAdd={handleAdd} />
        )}
        {activeTab === 'historial' && (
          <ExpenseTable expenses={expenses} onDelete={deleteExpense} />
        )}
      </main>
      <footer className="footer">
        <span>Creado por <a href="https://www.linkedin.com/in/harveyaquinomas/" target="_blank" rel="noreferrer">Harvey Aquino</a></span>
        <span className="footer-brand">VeyharCorp © 2026</span>
      </footer>
    </div>
  );
}
