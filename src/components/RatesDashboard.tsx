import React, { useMemo } from 'react';
import './RatesDashboard.css';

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

interface RatesDashboardProps {
  rates: MetalRate[];
}

const RatesDashboard: React.FC<RatesDashboardProps> = ({ rates }) => {
  const hyderabadRates = useMemo(() => {
    return rates.filter(rate => 
      rate.state.toLowerCase().includes('hyderabad')
    );
  }, [rates]);

  const latestRates = useMemo(() => {
    const goldRates = hyderabadRates.filter(rate => rate.metalType === 'Gold');
    const silverRates = hyderabadRates.filter(rate => rate.metalType === 'Silver');
    
    return {
      gold: goldRates.length > 0 ? goldRates[0] : null,
      silver: silverRates.length > 0 ? silverRates[0] : null
    };
  }, [hyderabadRates]);

  const stats = useMemo(() => {
    const goldRates = rates.filter(rate => rate.metalType === 'Gold');
    const silverRates = rates.filter(rate => rate.metalType === 'Silver');
    
    const avgGoldRate = goldRates.length > 0 
      ? goldRates.reduce((sum, rate) => sum + rate.rate, 0) / goldRates.length 
      : 0;
    
    const avgSilverRate = silverRates.length > 0 
      ? silverRates.reduce((sum, rate) => sum + rate.rate, 0) / silverRates.length 
      : 0;

    const maxGoldRate = goldRates.length > 0 
      ? Math.max(...goldRates.map(rate => rate.rate)) 
      : 0;
    
    const maxSilverRate = silverRates.length > 0 
      ? Math.max(...silverRates.map(rate => rate.rate)) 
      : 0;

    return {
      totalStates: new Set(rates.map(rate => rate.state)).size,
      avgGoldRate,
      avgSilverRate,
      maxGoldRate,
      maxSilverRate,
      lastUpdated: rates.length > 0 ? new Date(rates[0].fetchedAt) : new Date()
    };
  }, [rates]);

  if (rates.length === 0) {
    return (
      <div className="dashboard">
        <div className="card">
          <h2>📊 Dashboard</h2>
          <p>No rates data available. Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="card">
        <h2>📊 Dashboard Overview</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🏛️</div>
            <div className="stat-content">
              <div className="stat-value">{stats.totalStates}</div>
              <div className="stat-label">States Covered</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏰</div>
            <div className="stat-content">
              <div className="stat-value">{stats.lastUpdated.toLocaleTimeString()}</div>
              <div className="stat-label">Last Updated</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <div className="stat-value">₹{stats.avgGoldRate.toFixed(2)}</div>
              <div className="stat-label">Avg Gold Rate</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <div className="stat-value">₹{stats.avgSilverRate.toFixed(2)}</div>
              <div className="stat-label">Avg Silver Rate</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>🏆 Hyderabad Rates</h2>
        {hyderabadRates.length > 0 ? (
          <div className="hyderabad-rates">
            {latestRates.gold && (
              <div className="rate-card gold">
                <div className="rate-header">
                  <span className="metal-type gold">Gold</span>
                  <span className="state-name">Hyderabad</span>
                </div>
                <div className="rate-value">₹{latestRates.gold.rate.toFixed(2)}</div>
                <div className="rate-unit">{latestRates.gold.unit}</div>
                <div className="rate-time">
                  Updated: {new Date(latestRates.gold.fetchedAt).toLocaleString()}
                </div>
              </div>
            )}
            {latestRates.silver && (
              <div className="rate-card silver">
                <div className="rate-header">
                  <span className="metal-type silver">Silver</span>
                  <span className="state-name">Hyderabad</span>
                </div>
                <div className="rate-value">₹{latestRates.silver.rate.toFixed(2)}</div>
                <div className="rate-unit">{latestRates.silver.unit}</div>
                <div className="rate-time">
                  Updated: {new Date(latestRates.silver.fetchedAt).toLocaleString()}
                </div>
              </div>
            )}
          </div>
        ) : (
          <p>No rates available for Hyderabad at the moment.</p>
        )}
      </div>

      <div className="card">
        <h2>📊 Market Summary</h2>
        <div className="market-summary">
          <div className="summary-item">
            <h3>Gold Rates</h3>
            <div className="summary-stats">
              <div className="summary-stat">
                <span className="label">Average:</span>
                <span className="value gold">₹{stats.avgGoldRate.toFixed(2)}</span>
              </div>
              <div className="summary-stat">
                <span className="label">Highest:</span>
                <span className="value gold">₹{stats.maxGoldRate.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <div className="summary-item">
            <h3>Silver Rates</h3>
            <div className="summary-stats">
              <div className="summary-stat">
                <span className="label">Average:</span>
                <span className="value silver">₹{stats.avgSilverRate.toFixed(2)}</span>
              </div>
              <div className="summary-stat">
                <span className="label">Highest:</span>
                <span className="value silver">₹{stats.maxSilverRate.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatesDashboard;
