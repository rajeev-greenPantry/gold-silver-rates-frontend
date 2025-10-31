import React from 'react';
import './TopStates.css';

interface StateRateSummary {
  state: string;
  goldRate: number;
  silverRate: number;
  lastUpdated: string;
}

interface TopStatesProps {
  topStates: StateRateSummary[];
}

const TopStates: React.FC<TopStatesProps> = ({ topStates }) => {
  const getRankEmoji = (index: number) => {
    switch (index) {
      case 0: return '🥇';
      case 1: return '🥈';
      case 2: return '🥉';
      default: return '🏆';
    }
  };

  const getRankClass = (index: number) => {
    switch (index) {
      case 0: return 'rank-1';
      case 1: return 'rank-2';
      case 2: return 'rank-3';
      default: return '';
    }
  };

  if (topStates.length === 0) {
    return (
      <div className="top-states">
        <div className="card">
          <h2>🥇 Top States</h2>
          <p>No top states data available. Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="top-states">
      <div className="card">
        <h2>🥇 Top States by Combined Rates</h2>
        <p className="subtitle">Ranked by the sum of gold and silver rates</p>
        
        <div className="top-states-list">
          {topStates.map((state, index) => (
            <div key={state.state} className={`top-state-card ${getRankClass(index)}`}>
              <div className="rank-badge">
                {getRankEmoji(index)}
              </div>
              <div className="state-title">
                #{index + 1} {state.state}
              </div>
              <div className="state-rates-summary">
                <div className="rate-summary">
                  <div className="label">Gold</div>
                  <div className="value gold">₹{state.goldRate.toFixed(2)}</div>
                  <div className="unit">per gram</div>
                </div>
                <div className="rate-summary">
                  <div className="label">Silver</div>
                  <div className="value silver">₹{state.silverRate.toFixed(2)}</div>
                  <div className="unit">per gram</div>
                </div>
              </div>
              <div className="combined-rate">
                <div className="label">Combined Rate</div>
                <div className="value">₹{(state.goldRate + state.silverRate).toFixed(2)}</div>
              </div>
              <div className="last-updated">
                Last updated: {new Date(state.lastUpdated).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopStates;
