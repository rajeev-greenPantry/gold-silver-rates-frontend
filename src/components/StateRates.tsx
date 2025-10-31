import React, { useMemo, useState } from 'react';
import './StateRates.css';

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

interface StateRatesProps {
  rates: MetalRate[];
}

const StateRates: React.FC<StateRatesProps> = ({ rates }) => {
  const [filter, setFilter] = useState<'all' | 'gold' | 'silver'>('all');
  const [sortBy, setSortBy] = useState<'state' | 'rate'>('state');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const groupedRates = useMemo(() => {
    const groups: { [key: string]: { gold?: MetalRate; silver?: MetalRate } } = {};
    
    rates.forEach(rate => {
      if (!groups[rate.state]) {
        groups[rate.state] = {};
      }
      groups[rate.state][rate.metalType.toLowerCase() as 'gold' | 'silver'] = rate;
    });

    return groups;
  }, [rates]);

  const filteredAndSortedRates = useMemo(() => {
    let filtered = Object.entries(groupedRates);
    
    if (filter !== 'all') {
      filtered = filtered.filter(([_, rates]) => {
        if (filter === 'gold') return rates.gold;
        if (filter === 'silver') return rates.silver;
        return true;
      });
    }

    filtered.sort(([a, ratesA], [b, ratesB]) => {
      let comparison = 0;
      
      if (sortBy === 'state') {
        comparison = a.localeCompare(b);
      } else if (sortBy === 'rate') {
        const rateA = filter === 'gold' ? ratesA.gold?.rate || 0 : 
                     filter === 'silver' ? ratesA.silver?.rate || 0 :
                     (ratesA.gold?.rate || 0) + (ratesA.silver?.rate || 0);
        const rateB = filter === 'gold' ? ratesB.gold?.rate || 0 :
                     filter === 'silver' ? ratesB.silver?.rate || 0 :
                     (ratesB.gold?.rate || 0) + (ratesB.silver?.rate || 0);
        comparison = rateA - rateB;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [groupedRates, filter, sortBy, sortOrder]);

  if (rates.length === 0) {
    return (
      <div className="state-rates">
        <div className="card">
          <h2>🏛️ All States</h2>
          <p>No rates data available. Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="state-rates">
      <div className="card">
        <h2>🏛️ All States</h2>
        
        <div className="filters">
          <div className="filter-group">
            <label>Filter by Metal:</label>
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value as 'all' | 'gold' | 'silver')}
            >
              <option value="all">All Metals</option>
              <option value="gold">Gold Only</option>
              <option value="silver">Silver Only</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label>Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value as 'state' | 'rate')}
            >
              <option value="state">State Name</option>
              <option value="rate">Rate Value</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label>Order:</label>
            <select 
              value={sortOrder} 
              onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>

        <div className="states-list">
          {filteredAndSortedRates.map(([state, stateRates]) => (
            <div key={state} className="state-card">
              <h3>{state}</h3>
              <div className="state-rates">
                {stateRates.gold && (
                  <div className="rate-item">
                    <div className="label">Gold</div>
                    <div className="value gold">₹{stateRates.gold.rate.toFixed(2)}</div>
                    <div className="unit">{stateRates.gold.unit}</div>
                  </div>
                )}
                {stateRates.silver && (
                  <div className="rate-item">
                    <div className="label">Silver</div>
                    <div className="value silver">₹{stateRates.silver.rate.toFixed(2)}</div>
                    <div className="unit">{stateRates.silver.unit}</div>
                  </div>
                )}
              </div>
              <div className="last-updated">
                Last updated: {stateRates.gold?.fetchedAt || stateRates.silver?.fetchedAt ? 
                  new Date(stateRates.gold?.fetchedAt || stateRates.silver?.fetchedAt || '').toLocaleString() : 
                  'Unknown'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StateRates;
