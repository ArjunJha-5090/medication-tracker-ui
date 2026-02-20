import React from 'react';
import PropTypes from 'prop-types';
import { Pill, AlertCircle, CheckCircle2 } from 'lucide-react';

const StatCard = ({ label, value, icon: Icon, iconBg, iconColor }) => {
    return (
        <div className="stat-card">
            <div
                className="stat-icon"
                style={{ background: iconBg }}
            >
                <Icon size={20} color={iconColor} aria-hidden="true" />
            </div>
            <div>
                <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                    {label}
                </p>
                <p style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
                    {value}
                </p>
            </div>
        </div>
    );
};

StatCard.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.number.isRequired,
    icon: PropTypes.elementType.isRequired,
    iconBg: PropTypes.string.isRequired,
    iconColor: PropTypes.string.isRequired,
};

const SummaryStats = ({ medications }) => {
    const activeCount = medications.filter(m => m.status === 'active').length;
    const completedCount = medications.filter(m => m.status === 'completed').length;
    const refillWarningCount = medications.filter(m => m.status === 'active' && m.refillsRemaining < 1).length;

    return (
        <div className="stats-grid">
            <StatCard
                label="Active Prescriptions"
                value={activeCount}
                icon={Pill}
                iconBg="var(--accent-dim)"
                iconColor="var(--accent)"
            />
            <StatCard
                label="Refills Needed"
                value={refillWarningCount}
                icon={AlertCircle}
                iconBg="var(--amber-dim)"
                iconColor="var(--amber)"
            />
            <StatCard
                label="Completed Therapies"
                value={completedCount}
                icon={CheckCircle2}
                iconBg="rgba(156, 163, 175, 0.12)"
                iconColor="rgba(156, 163, 175, 0.7)"
            />
        </div>
    );
};

SummaryStats.propTypes = {
    medications: PropTypes.arrayOf(
        PropTypes.shape({
            status: PropTypes.string.isRequired,
            refillsRemaining: PropTypes.number,
        })
    ).isRequired,
};

export default SummaryStats;
