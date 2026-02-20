import React, { useState, memo } from 'react';
import PropTypes from 'prop-types';
import StatusBadge from './StatusBadge';
import { ChevronDown, ChevronUp, AlertCircle, Calendar, User, MapPin } from 'lucide-react';

const MedicationRow = memo(({ medication }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const showRefillWarning = medication.status === 'active' && medication.refillsRemaining < 1;
    const isRefillCritical = medication.refillsRemaining === 0;

    const toggle = () => setIsExpanded(prev => !prev);
    const handleKey = (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    };

    return (
        <div className={`med-row${isExpanded ? ' expanded' : ''}`}>
            {/* ──── Summary Row ──── */}
            <div
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                aria-controls={`details-${medication.id}`}
                onClick={toggle}
                onKeyDown={handleKey}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px 20px',
                }}
            >
                {/* Left: name + dosage */}
                <div style={{ flex: 1, minWidth: 0, paddingRight: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <h3 style={{
                            fontSize: '14px',
                            fontWeight: 700,
                            color: 'var(--text-primary)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }}>
                            {medication.name}
                        </h3>
                        {showRefillWarning && (
                            <span style={{
                                display: 'inline-flex', alignItems: 'center', gap: '4px',
                                padding: '2px 8px', borderRadius: '99px', fontSize: '11px', fontWeight: 600,
                                background: 'var(--amber-dim)', color: 'var(--amber)',
                                border: '1px solid rgba(251,191,36,0.25)',
                            }}>
                                <AlertCircle size={10} aria-hidden="true" />
                                Refill Needed
                            </span>
                        )}
                    </div>
                    <p style={{
                        fontSize: '13px',
                        color: 'var(--text-muted)',
                        marginTop: '3px',
                        display: 'flex', alignItems: 'center', gap: '8px',
                    }}>
                        <span>{medication.dosage}</span>
                        <span style={{ opacity: 0.3 }}>·</span>
                        <span>{medication.frequency}</span>
                    </p>
                </div>

                {/* Right: badge + chevron */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}>
                    <StatusBadge status={medication.status} />
                    {isExpanded
                        ? <ChevronUp size={15} color="var(--text-muted)" aria-hidden="true" />
                        : <ChevronDown size={15} color="var(--text-muted)" aria-hidden="true" />
                    }
                </div>
            </div>

            {/* ──── Expanded Detail Panel ──── */}
            {isExpanded && (
                <div
                    id={`details-${medication.id}`}
                    className="expand-panel"
                    style={{ padding: '16px 20px 20px' }}
                >
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '16px',
                    }}>
                        {/* Instructions + Last Refill */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            <div>
                                <p style={{
                                    fontSize: '10px', fontWeight: 600, textTransform: 'uppercase',
                                    letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '8px',
                                }}>
                                    Instructions
                                </p>
                                <div className="detail-block">
                                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                        {medication.instructions || 'No specific instructions provided.'}
                                    </p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Calendar size={13} color="var(--text-muted)" aria-hidden="true" />
                                <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                                    Last Refill:{' '}
                                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                                        {medication.lastRefillDate}
                                    </span>
                                </span>
                            </div>
                        </div>

                        {/* Prescriber + Pharmacy + Refills */}
                        <div className="detail-block" style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                            {/* Prescriber */}
                            <div style={{ display: 'flex', gap: '10px', paddingBottom: '12px' }}>
                                <User size={14} color="var(--text-muted)" style={{ marginTop: '2px', flexShrink: 0 }} aria-hidden="true" />
                                <div>
                                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '2px' }}>Prescriber</p>
                                    <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                        {medication.prescriber || 'Unknown'}
                                    </p>
                                </div>
                            </div>

                            <div style={{ borderTop: '1px solid var(--border)', margin: '0', paddingTop: '12px', paddingBottom: '12px', display: 'flex', gap: '10px' }}>
                                <MapPin size={14} color="var(--text-muted)" style={{ marginTop: '2px', flexShrink: 0 }} aria-hidden="true" />
                                <div>
                                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '2px' }}>Pharmacy</p>
                                    <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                        {medication.pharmacy || 'Unknown'}
                                    </p>
                                </div>
                            </div>

                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
                                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                                    Refills Remaining:{' '}
                                    <span style={{
                                        fontWeight: 700,
                                        color: isRefillCritical ? 'var(--amber)' : 'var(--text-primary)',
                                    }}>
                                        {medication.refillsRemaining}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
});

MedicationRow.displayName = 'MedicationRow';

MedicationRow.propTypes = {
    medication: PropTypes.shape({
        id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        dosage: PropTypes.string.isRequired,
        frequency: PropTypes.string.isRequired,
        status: PropTypes.string.isRequired,
        refillsRemaining: PropTypes.number,
        lastRefillDate: PropTypes.string,
        instructions: PropTypes.string,
        prescriber: PropTypes.string,
        pharmacy: PropTypes.string,
    }).isRequired,
};

export default MedicationRow;
