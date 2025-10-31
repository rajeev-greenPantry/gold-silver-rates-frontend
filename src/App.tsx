import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import RatesDashboard from './components/RatesDashboard';
import StateRates from './components/StateRates';
import TopStates from './components/TopStates';
import Header from './components/Header';

interface MetalRate {
  id: number;
  metalType: string;
  state: string;
  city: string;
  rate: number;
  unit: string;
  fetchedAt: string;
  createdAt: string;
}

interface StateRateSummary {
  state: string;
  goldRate: number;
  silverRate: number;
  lastUpdated: string;
}

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [rates, setRates] = useState<MetalRate[]>([]);
  const [topStates, setTopStates] = useState<StateRateSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5295/api';

  const fetchRates = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/rates/all`);
      if (!response.ok) {
        throw new Error('Failed to fetch rates');
      }
      const data = await response.json();
      setRates(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL]);

  const fetchTopStates = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/rates/top-states?count=3`);
      if (!response.ok) {
        throw new Error('Failed to fetch top states');
      }
      const data = await response.json();
      setTopStates(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL]);

  useEffect(() => {
    if (activeTab === 'dashboard' || activeTab === 'states') {
      fetchRates();
    }
    if (activeTab === 'top-states') {
      fetchTopStates();
    }
  }, [activeTab, fetchRates, fetchTopStates]);

  const renderContent = () => {
    if (loading) {
      return (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading rates...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="error">
          <h3>Error</h3>
          <p>{error}</p>
          <button onClick={() => {
            if (activeTab === 'top-states') {
              fetchTopStates();
            } else {
              fetchRates();
            }
          }}>Retry</button>
        </div>
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <RatesDashboard rates={rates} />;
      case 'states':
        return <StateRates rates={rates} />;
      case 'top-states':
        return <TopStates topStates={topStates} />;
      default:
        return <RatesDashboard rates={rates} />;
    }
  };

  return (
    <div className="App">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;