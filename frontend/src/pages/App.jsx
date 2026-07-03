import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Items from './Items';
import ItemDetail from './ItemDetail';
import { DataProvider } from '../state/DataContext';

function App() {
  return (
    <DataProvider>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <nav aria-label="Main navigation" style={{
        padding: '12px 24px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
      }}>
        <Link to="/" style={{
          fontWeight: 600,
          fontSize: 16,
          color: 'var(--foreground)',
          textDecoration: 'none',
        }}>
          Items
        </Link>
      </nav>
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Items />} />
          <Route path="/items/:id" element={<ItemDetail />} />
        </Routes>
      </main>
    </DataProvider>
  );
}

export default App;
