import React from 'react';
import { Navbar } from '../components/Navbar';

export const About = () => {
  return (
    <div>
      <Navbar />
      <div className="container" style={{ padding: '60px 0', maxWidth: '800px' }}>
        <h1 className="mb-2">About the Data Architecture</h1>
        <p className="text-sub mb-2">
          This platform is a specialized analytics engine designed to provide insights into Indian state-level borrowings and fiscal discipline.
        </p>
        
        <div className="card mt-4">
          <h3>Dataset Scope</h3>
          <p className="mt-4">
            The system strictly uses the <strong>rbistateloans20002026SYNTHETIC.csv</strong> dataset, covering financial years from 2000–01 to 2026–27.
          </p>
          
          <h4 className="mt-4">Core Data Columns:</h4>
          <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
            <li><strong>State</strong>: Indian state name.</li>
            <li><strong>Financial Year</strong>: FY range (e.g., 2015-16).</li>
            <li><strong>RBI Facility</strong>: WMA | SDF | Overdraft.</li>
            <li><strong>Amount Borrowed</strong>: In ₹ crore.</li>
            <li><strong>Interest Rate</strong>: Current yield/cost in %.</li>
            <li><strong>Outstanding Balance</strong>: Cumulative state debt for the facility.</li>
          </ul>
        </div>

        <div className="card mt-4" style={{ borderColor: 'var(--accent-gold)' }}>
          <h3>FRBM Compliance</h3>
          <p className="mt-4">
            The Fiscal Responsibility and Budget Management (FRBM) Act provides the framework for fiscal discipline. This tool helps map borrowing trends against historical and predictive markers within that framework.
          </p>
        </div>

        <div className="mt-4" style={{ background: '#fef2f2', border: '1px solid #fee2e2', padding: '20px', borderRadius: '12px' }}>
          <h4 style={{ color: '#991b1b' }}>Out of Scope</h4>
          <p style={{ color: '#b91c1c', fontSize: '0.9rem', marginTop: '5px' }}>
            Please note that district-wise data, audited CAG numbers, and years outside the 2000-2026 range are outside the current data scope.
          </p>
        </div>
      </div>
    </div>
  );
};
