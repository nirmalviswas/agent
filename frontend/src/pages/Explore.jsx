import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { kpiAPI } from '../services/api';

export const Explore = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [stateFilter, setStateFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await kpiAPI.getOverview();
        setData(res.data.raw_sample || []);
        setFilteredData(res.data.raw_sample || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let filtered = [...data];
    if (stateFilter) filtered = filtered.filter(d => d.state === stateFilter);
    if (yearFilter) filtered = filtered.filter(d => String(d.financialyear) === yearFilter);
    if (typeFilter) filtered = filtered.filter(d => d.rbifacility === typeFilter);
    setFilteredData(filtered);
  }, [stateFilter, yearFilter, typeFilter, data]);

  const uniqueStates = [...new Set(data.map(d => d.state))].sort();
  const uniqueYears = [...new Set(data.map(d => d.financialyear))].sort();

  return (
    <div>
      <Navbar />
      <div className="container" style={{ padding: '40px 0' }}>
        <h1 className="mb-2">Data Explorer</h1>
        <p className="text-sub mb-4">Detailed records of RBI state-level loans (2000-2026).</p>

        <div className="card mb-4" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label className="chat-card-title" style={{ display: 'block', marginBottom: '5px' }}>State</label>
            <select className="input-field" value={stateFilter} onChange={(e) => setStateFilter(e.target.value)}>
              <option value="">All States</option>
              {uniqueStates.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label className="chat-card-title" style={{ display: 'block', marginBottom: '5px' }}>Financial Year</label>
            <select className="input-field" value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
              <option value="">All Years</option>
              {uniqueYears.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label className="chat-card-title" style={{ display: 'block', marginBottom: '5px' }}>Facility</label>
            <select className="input-field" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="">All Types</option>
              <option value="WMA">WMA</option>
              <option value="SDF">SDF</option>
              <option value="Overdraft">Overdraft</option>
            </select>
          </div>
          <div style={{ alignSelf: 'flex-end' }}>
            <button className="btn btn-outline" onClick={() => { setStateFilter(''); setYearFilter(''); setTypeFilter(''); }}>Reset</button>
          </div>
        </div>

        <div className="card" style={{ padding: '0', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ background: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <tr>
                <th style={{ padding: '16px' }}>State</th>
                <th style={{ padding: '16px' }}>FY</th>
                <th style={{ padding: '16px' }}>Facility</th>
                <th style={{ padding: '16px' }}>Borrowed (₹ Cr)</th>
                <th style={{ padding: '16px' }}>Int Rate</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" style={{ padding: '40px', textAlign: 'center' }}>Loading dataset...</td></tr>
              ) : filteredData.length === 0 ? (
                <tr><td colSpan="5" style={{ padding: '40px', textAlign: 'center' }}>No records found.</td></tr>
              ) : (
                filteredData.map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '16px', fontWeight: 600 }}>{row.state}</td>
                    <td style={{ padding: '16px' }}>{row.financialyear}</td>
                    <td style={{ padding: '16px' }}>
                      <span style={{ 
                        padding: '4px 8px', 
                        borderRadius: '6px', 
                        fontSize: '0.75rem', 
                        fontWeight: 700,
                        background: row.rbifacility === 'WMA' ? '#e0e7ff' : row.rbifacility === 'SDF' ? '#dcfce7' : '#fee2e2',
                        color: row.rbifacility === 'WMA' ? '#4338ca' : row.rbifacility === 'SDF' ? '#15803d' : '#b91c1c'
                      }}>
                        {row.rbifacility}
                      </span>
                    </td>
                    <td style={{ padding: '16px' }}>₹{row.amountborrowedcrore?.toLocaleString()}</td>
                    <td style={{ padding: '16px' }}>{row.interestratepercent}%</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
