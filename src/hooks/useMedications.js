import { useState, useMemo } from 'react';
import { medications as initialMedications } from '../data/medications';

export const useMedications = () => {
    const [medications] = useState(initialMedications);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredMedications = useMemo(() => {
        return medications.filter((med) => {
            const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesStatus = statusFilter === 'all' || med.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [medications, searchQuery, statusFilter]);

    const stats = useMemo(() => {
        return {
            active: medications.filter(m => m.status === 'active').length,
            completed: medications.filter(m => m.status === 'completed').length,
            refillWarning: medications.filter(m => m.status === 'active' && m.refillsRemaining < 1).length,
        };
    }, [medications]);

    return {
        medications: filteredMedications,
        allMedications: medications,
        searchQuery,
        setSearchQuery,
        statusFilter,
        setStatusFilter,
        stats,
    };
};
