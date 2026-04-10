import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus } from 'react-icons/hi';
import MapView from '../components/map/MapView';
import MapFilters from '../components/map/MapFilters';
import ReportModal from '../components/report/ReportModal';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { useReports } from '../hooks/useReports';
import { useUser } from '../context/UserContext';
import toast from 'react-hot-toast';
import './MapPage.css';

export default function MapPage() {
  const { reports, loading, createReport, claimReport, completeReport } = useReports();
  const { user, refreshUser } = useUser();
  
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [pickingLocation, setPickingLocation] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [filters, setFilters] = useState({ severity: [], status: [] });
  const [flyTo, setFlyTo] = useState(null);

  // Filter reports client-side
  const filteredReports = useMemo(() => {
    let result = reports;
    if (filters.severity?.length > 0) {
      result = result.filter(r => filters.severity.includes(r.severity));
    }
    if (filters.status?.length > 0) {
      result = result.filter(r => filters.status.includes(r.status));
    }
    return result;
  }, [reports, filters]);

  const handleOpenReport = useCallback(() => {
    setShowReportModal(true);
    setPickingLocation(false);
    setSelectedLocation(null);
  }, []);

  const handleCloseReport = useCallback(() => {
    setShowReportModal(false);
    setPickingLocation(false);
    setSelectedLocation(null);
  }, []);

  const handlePickLocation = useCallback((location) => {
    if (location) {
      setSelectedLocation(location);
      setPickingLocation(false);
    } else {
      // User wants to pick on map
      setPickingLocation(true);
      setShowReportModal(false);
      toast('Click anywhere on the map to select location', { icon: '📍', duration: 4000 });
    }
  }, []);

  const handleLocationPicked = useCallback((latlng) => {
    setSelectedLocation({ lat: latlng.lat, lng: latlng.lng });
    setPickingLocation(false);
    setShowReportModal(true);
    toast.success('Location selected!');
  }, []);

  const handleSubmitReport = useCallback(async (formData) => {
    formData.append('userId', user?.id || 'usr-demo');
    await createReport(formData);
    toast.success('🎉 Report submitted successfully!');
    refreshUser();
  }, [user, createReport, refreshUser]);

  const handleClaim = useCallback(async (reportId, userId) => {
    try {
      await claimReport(reportId, userId || user?.id);
      toast.success('🧹 You claimed this spot for cleanup!');
      refreshUser();
    } catch (err) {
      toast.error(err.message || 'Failed to claim');
    }
  }, [claimReport, user, refreshUser]);

  const handleComplete = useCallback(async (reportId, userId) => {
    try {
      await completeReport(reportId, userId || user?.id);
      toast.success('🎉 Amazing! Marked as cleaned!');
      refreshUser();
    } catch (err) {
      toast.error(err.message || 'Failed to complete');
    }
  }, [completeReport, user, refreshUser]);

  if (loading) {
    return (
      <div className="map-page">
        <LoadingSkeleton type="map" />
      </div>
    );
  }

  return (
    <div className="map-page">
      <div className="map-wrapper">
        <MapView
          reports={filteredReports}
          onClaim={handleClaim}
          onComplete={handleComplete}
          userId={user?.id}
          pickingLocation={pickingLocation}
          onLocationPicked={handleLocationPicked}
          showHeatmap={showHeatmap}
          flyTo={flyTo}
        />

        <MapFilters
          filters={filters}
          onFiltersChange={setFilters}
          showHeatmap={showHeatmap}
          onToggleHeatmap={() => setShowHeatmap(!showHeatmap)}
        />

        {/* Floating Report Button */}
        <motion.button
          className="fab-report btn btn-primary"
          onClick={handleOpenReport}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
          id="fab-report-btn"
        >
          <HiPlus style={{ fontSize: '1.5rem' }} />
          <span className="fab-label">Report Spot</span>
        </motion.button>

        {/* Picking Location Indicator */}
        <AnimatePresence>
          {pickingLocation && (
            <motion.div
              className="picking-indicator glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <span className="picking-pulse"></span>
              📍 Click on the map to select a location
              <button className="btn btn-sm btn-secondary" onClick={() => {
                setPickingLocation(false);
                setShowReportModal(true);
              }}>
                Cancel
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Report count */}
        <div className="map-report-count glass-card-light">
          <span>{filteredReports.length} report{filteredReports.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      <ReportModal
        isOpen={showReportModal}
        onClose={handleCloseReport}
        onSubmit={handleSubmitReport}
        selectedLocation={selectedLocation}
        onPickLocation={handlePickLocation}
      />
    </div>
  );
}
