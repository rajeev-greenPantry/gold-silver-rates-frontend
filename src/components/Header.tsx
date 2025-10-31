import React from 'react';
import './Header.css';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>🏆 Gold & Silver Rates</h1>
          <p>Real-time precious metal rates across India</p>
        </div>
        <nav className="nav">
          <button
            className={`nav-button ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => onTabChange('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`nav-button ${activeTab === 'states' ? 'active' : ''}`}
            onClick={() => onTabChange('states')}
          >
            🏛️ All States
          </button>
          <button
            className={`nav-button ${activeTab === 'top-states' ? 'active' : ''}`}
            onClick={() => onTabChange('top-states')}
          >
            🥇 Top States
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
