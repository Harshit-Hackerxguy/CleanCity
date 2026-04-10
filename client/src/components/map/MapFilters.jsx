import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiFilter, HiX, HiSearch } from 'react-icons/hi';
import { SEVERITY_CONFIG, STATUS_CONFIG } from '../../utils/constants';
import './MapFilters.css';

export default function MapFilters({ filters, onFiltersChange, showHeatmap, onToggleHeatmap }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleSeverity = (sev) => {
    const current = filters.severity || [];
    const updated = current.includes(sev) 
      ? current.filter(s => s !== sev)
      : [...current, sev];
    onFiltersChange({ ...filters, severity: updated });
  };

  const toggleStatus = (status) => {
    const current = filters.status || [];
    const updated = current.includes(status)
      ? current.filter(s => s !== status)
      : [...current, status];
    onFiltersChange({ ...filters, status: updated });
  };

  const clearFilters = () => {
    onFiltersChange({ severity: [], status: [] });
  };

  const hasActiveFilters = (filters.severity?.length > 0) || (filters.status?.length > 0);

  return (
    <>
      <button
        className={`map-filter-toggle glass-card ${isOpen ? 'active' : ''} ${hasActiveFilters ? 'has-filters' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        id="map-filter-toggle"
      >
        <HiFilter />
        {hasActiveFilters && <span className="filter-count">{(filters.severity?.length || 0) + (filters.status?.length || 0)}</span>}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="map-filters-panel glass-card"
            initial={{ opacity: 0, x: -20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="filters-header">
              <h3>Filters</h3>
              <button className="btn-close" onClick={() => setIsOpen(false)}>
                <HiX />
              </button>
            </div>

            <div className="filter-group">
              <label className="filter-label">Severity</label>
              <div className="filter-chips">
                {Object.entries(SEVERITY_CONFIG).map(([key, cfg]) => (
                  <button
                    key={key}
                    className={`filter-chip severity-${key} ${(filters.severity || []).includes(key) ? 'active' : ''}`}
                    onClick={() => toggleSeverity(key)}
                  >
                    {cfg.icon} {cfg.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label className="filter-label">Status</label>
              <div className="filter-chips">
                {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                  <button
                    key={key}
                    className={`filter-chip status-${key} ${(filters.status || []).includes(key) ? 'active' : ''}`}
                    onClick={() => toggleStatus(key)}
                  >
                    {cfg.icon} {cfg.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label className="filter-label">View</label>
              <button
                className={`filter-chip heatmap-toggle ${showHeatmap ? 'active' : ''}`}
                onClick={onToggleHeatmap}
              >
                🔥 Heatmap {showHeatmap ? 'ON' : 'OFF'}
              </button>
            </div>

            {hasActiveFilters && (
              <button className="btn btn-secondary btn-sm clear-filters-btn" onClick={clearFilters}>
                Clear All Filters
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
