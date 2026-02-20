import React from 'react';
import { Zap } from 'lucide-react';

const Header = () => {
    return (
        <header style={{ textAlign: 'center', paddingTop: '48px', paddingBottom: '40px' }}>
            {/* Top badge pill */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                <span className="badge-pill">
                    <Zap size={11} color="var(--accent)" aria-hidden="true" />
                    Healthcare Simplified
                </span>
            </div>

            {/* Logo headline */}
            <h1
                style={{
                    fontSize: 'clamp(52px, 8vw, 88px)',
                    fontWeight: 900,
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                    marginBottom: '20px',
                }}
            >
                <span className="logo-white">MEDI</span>
                <span className="logo-green">TRACK</span>
            </h1>

            {/* Subtitle */}
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '4px' }}>
                Where better care begins.
            </p>
            <p style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 600 }}>
                Manage your prescriptions with precision.
            </p>
        </header>
    );
};

export default Header;
