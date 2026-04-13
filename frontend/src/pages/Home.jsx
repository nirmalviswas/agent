import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';

export const Home = () => {
  return (
    <div>
      <Navbar />
      <main>
        <div style={{ background: 'linear-gradient(135deg, #0a2540 0%, #163a5f 100%)', color: 'white', padding: '80px 0', textAlign: 'center' }}>
          <div className="container">
            <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Powering State Fiscal Intelligence</h1>
            <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '700px', margin: '0 auto 40px' }}>
              The ultimate AI-powered tool for tracking RBI loan patterns, FRBM compliance, and deep state debt sustainability analytics across 2000-2026.
            </p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
              <Link to="/chat" className="btn btn-accent" style={{ padding: '15px 30px', fontSize: '1.1rem', textDecoration: 'none' }}>Ask the Bot</Link>
              <Link to="/explore" className="btn btn-outline" style={{ padding: '15px 30px', fontSize: '1.1rem', color: 'white', borderColor: 'white', textDecoration: 'none' }}>Explore Data</Link>
            </div>
          </div>
        </div>

        <div className="container" style={{ padding: '80px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            <div className="card">
              <div style={{ fontSize: '2rem', marginBottom: '15px' }}>🤖</div>
              <h3 className="mb-2">AI-Driven Analytics</h3>
              <p className="text-sub">Query complex fiscal trends using natural language. Grounded in exact CSV data from RBI facilities.</p>
            </div>
            <div className="card">
              <div style={{ fontSize: '2rem', marginBottom: '15px' }}>⚖️</div>
              <h3 className="mb-2">FRBM Compliance</h3>
              <p className="text-sub">Monitor fiscal discipline targets and analyze state-wise compliance with financial regulation norms.</p>
            </div>
            <div className="card">
              <div style={{ fontSize: '2rem', marginBottom: '15px' }}>📊</div>
              <h3 className="mb-2">Interactive Explorer</h3>
              <p className="text-sub">Deep dive into WMA, SDF, and Overdraft data with structured filters for years and specific states.</p>
            </div>
          </div>
        </div>
      </main>

      <footer style={{ background: '#f1f5f9', padding: '40px 0', marginTop: '60px' }}>
        <div className="container" style={{ textAlign: 'center', color: '#64748b' }}>
          <p>© 2026 RBI FRBM Based State Debt Analytics. All rights reserved.</p>
          <div style={{ marginTop: '10px', display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link to="/about" style={{ color: 'inherit' }}>About</Link>
            <a href="#" style={{ color: 'inherit' }}>Data Principles</a>
            <a href="#" style={{ color: 'inherit' }}>Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
