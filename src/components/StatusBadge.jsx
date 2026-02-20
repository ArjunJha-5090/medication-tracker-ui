import React from 'react';
import PropTypes from 'prop-types';

const StatusBadge = ({ status }) => {
    const isActive = status === 'active';
    return (
        <span
            className={isActive ? 'badge-active' : 'badge-completed'}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '3px 10px',
                borderRadius: '99px',
                fontSize: '11px',
                fontWeight: 600,
                textTransform: 'capitalize',
                letterSpacing: '0.02em',
                whiteSpace: 'nowrap',
            }}
        >
            {status}
        </span>
    );
};

StatusBadge.propTypes = {
    status: PropTypes.string.isRequired,
};

export default StatusBadge;
