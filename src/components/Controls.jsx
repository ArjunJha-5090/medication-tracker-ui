import React from 'react';
import PropTypes from 'prop-types';
import { Search, ChevronDown } from 'lucide-react';

export const SearchBar = ({ value, onChange }) => {
    return (
        <div style={{ position: 'relative', flex: 1 }}>
            <label htmlFor="search-medications" className="sr-only">Search medications</label>
            <div style={{
                position: 'absolute',
                inset: '0 auto 0 0',
                display: 'flex',
                alignItems: 'center',
                paddingLeft: '12px',
                pointerEvents: 'none',
            }}>
                <Search size={15} color="var(--text-muted)" aria-hidden="true" />
            </div>
            <input
                id="search-medications"
                type="text"
                className="dark-input"
                style={{
                    width: '100%',
                    paddingLeft: '38px',
                    paddingRight: '12px',
                    paddingTop: '9px',
                    paddingBottom: '9px',
                }}
                placeholder="Search medications..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
};

SearchBar.propTypes = {
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};

export const FilterDropdown = ({ value, onChange }) => {
    return (
        <div style={{ position: 'relative', minWidth: '148px' }}>
            <label htmlFor="status-filter" className="sr-only">Filter by status</label>
            <select
                id="status-filter"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="dark-input"
                style={{
                    width: '100%',
                    padding: '9px 36px 9px 12px',
                    appearance: 'none',
                    cursor: 'pointer',
                    WebkitAppearance: 'none',
                }}
            >
                <option value="all" style={{ background: '#1a1a22' }}>All Status</option>
                <option value="active" style={{ background: '#1a1a22' }}>Active</option>
                <option value="completed" style={{ background: '#1a1a22' }}>Completed</option>
            </select>
            <div style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                pointerEvents: 'none',
            }}>
                <ChevronDown size={14} color="var(--text-muted)" aria-hidden="true" />
            </div>
        </div>
    );
};

FilterDropdown.propTypes = {
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};
