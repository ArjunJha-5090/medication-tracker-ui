import React from 'react';
import MedicationRow from './MedicationRow';
import { FileText } from 'lucide-react';

const MedicationList = ({ medications, isLoading }) => {
    if (isLoading) {
        return (
            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[1, 2, 3].map((i) => (
                    <div key={i} className="skeleton" style={{ height: '64px', borderRadius: '10px' }} />
                ))}
            </div>
        );
    }

    if (medications.length === 0) {
        return (
            <div style={{
                padding: '56px 24px',
                textAlign: 'center',
                border: '1.5px dashed rgba(255,255,255,0.1)',
                borderRadius: '16px',
                margin: '16px',
            }}>
                <div style={{
                    width: '48px', height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 16px',
                }}>
                    <FileText size={20} color="var(--text-muted)" aria-hidden="true" />
                </div>
                <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    No medications found
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                    Try adjusting your search or filters
                </p>
            </div>
        );
    }

    return (
        <div style={{ overflow: 'hidden' }}>
            {medications.map((med) => (
                <MedicationRow key={med.id} medication={med} />
            ))}
        </div>
    );
};

export default MedicationList;
