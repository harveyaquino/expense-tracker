import { useState } from 'react';

export default function Header({ activeTab, onTabChange }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'nuevo', label: 'Nuevo Gasto' },
    { id: 'historial', label: 'Historial' },
  ];

  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo-block">
          <div className="logo-mark">
            <span className="logo-v">V</span>
            <span className="logo-c">C</span>
          </div>
          <div className="logo-text">
            <span className="logo-title">VeyharCorp</span>
            <span className="logo-sub">Tracker</span>
          </div>
        </div>

        <nav className="nav-desktop">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-btn ${activeTab === tab.id ? 'nav-btn--active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className={`ham-bar ${menuOpen ? 'open' : ''}`} />
          <span className={`ham-bar ${menuOpen ? 'open' : ''}`} />
          <span className={`ham-bar ${menuOpen ? 'open' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <nav className="nav-mobile">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-btn-mobile ${activeTab === tab.id ? 'nav-btn-mobile--active' : ''}`}
              onClick={() => { onTabChange(tab.id); setMenuOpen(false); }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
