import React from 'react';
import Header from './components/Header';
import { SearchBar, FilterDropdown } from './components/Controls';
import MedicationList from './components/MedicationList';
import SummaryStats from './components/SummaryStats';
import { useMedications } from './hooks/useMedications';
import { Shield } from 'lucide-react';

function App() {
  const {
    medications: filteredMedications,
    allMedications,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
  } = useMedications();

  return (
    <div style={{ minHeight: '100vh' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>

        {/* ── Header ── */}
        <Header />

        {/* ── Stats ── */}
        <SummaryStats medications={allMedications} />

        {/* ── Main Panel ── */}
        <main className="glass-card" style={{ overflow: 'hidden' }}>

          {/* Controls bar */}
          <div style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            zIndex: 10,
            background: 'rgba(13,13,18,0.85)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}>
            <div style={{ flex: 1, minWidth: '160px' }}>
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
            <FilterDropdown value={statusFilter} onChange={setStatusFilter} />
          </div>

          {/* List */}
          <MedicationList medications={filteredMedications} isLoading={false} />
        </main>

        {/* ── Footer ── */}
        <footer className="footer-bar">
          <Shield size={13} color="var(--text-muted)" aria-hidden="true" />
          <span>Secure · Private · Intelligent</span>
        </footer>

      </div>
    </div>
  );
}

export default App;
