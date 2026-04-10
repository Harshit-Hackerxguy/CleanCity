import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiLocationMarker, HiPhotograph, HiUpload } from 'react-icons/hi';
import { SEVERITY_CONFIG } from '../../utils/constants';
import './ReportModal.css';

export default function ReportModal({ isOpen, onClose, onSubmit, selectedLocation, onPickLocation }) {
  const [severity, setSeverity] = useState('medium');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = useCallback((e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedLocation) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('latitude', selectedLocation.lat);
      formData.append('longitude', selectedLocation.lng);
      formData.append('severity', severity);
      formData.append('description', description);
      if (imageFile) formData.append('image', imageFile);

      await onSubmit(formData);

      // Reset form
      setSeverity('medium');
      setDescription('');
      setImageFile(null);
      setImagePreview(null);
      onClose();
    } catch (err) {
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          onPickLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => {
          // Fallback: let user click map
          onPickLocation(null);
        }
      );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="report-modal glass-card"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div className="modal-header">
              <h2>📍 Report a Spot</h2>
              <button className="btn-close" onClick={onClose}>
                <HiX />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="report-form">
              {/* Location */}
              <div className="form-group">
                <label className="form-label">Location</label>
                <div className="location-options">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleGetLocation}
                  >
                    <HiLocationMarker /> Use My Location
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onPickLocation(null)}
                  >
                    📍 Pick on Map
                  </button>
                </div>
                {selectedLocation && (
                  <div className="location-selected">
                    <span className="location-pin">📍</span>
                    <span>{selectedLocation.lat.toFixed(4)}, {selectedLocation.lng.toFixed(4)}</span>
                  </div>
                )}
              </div>

              {/* Image Upload */}
              <div className="form-group">
                <label className="form-label">Photo</label>
                <div
                  className={`image-upload-zone ${imagePreview ? 'has-image' : ''}`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('report-image-input')?.click()}
                >
                  {imagePreview ? (
                    <div className="image-preview">
                      <img src={imagePreview} alt="Preview" />
                      <button
                        type="button"
                        className="image-remove"
                        onClick={(e) => {
                          e.stopPropagation();
                          setImageFile(null);
                          setImagePreview(null);
                        }}
                      >
                        <HiX />
                      </button>
                    </div>
                  ) : (
                    <div className="upload-placeholder">
                      <HiPhotograph className="upload-icon" />
                      <p>Click or drag & drop an image</p>
                      <span>JPG, PNG, WebP (max 10MB)</span>
                    </div>
                  )}
                  <input
                    id="report-image-input"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{ display: 'none' }}
                  />
                </div>
              </div>

              {/* Severity */}
              <div className="form-group">
                <label className="form-label">Severity</label>
                <div className="severity-options">
                  {Object.entries(SEVERITY_CONFIG).map(([key, cfg]) => (
                    <button
                      key={key}
                      type="button"
                      className={`severity-option ${key} ${severity === key ? 'active' : ''}`}
                      onClick={() => setSeverity(key)}
                      style={{ '--sev-color': cfg.color }}
                    >
                      <span className="sev-icon">{cfg.icon}</span>
                      <span className="sev-label">{cfg.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="form-group">
                <label className="form-label">Description (optional)</label>
                <textarea
                  className="form-input"
                  placeholder="Describe the garbage location..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-lg submit-btn"
                disabled={!selectedLocation || loading}
              >
                {loading ? (
                  <span className="submit-loading">
                    <span className="spinner"></span>
                    Submitting...
                  </span>
                ) : (
                  <>
                    <HiUpload /> Submit Report
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
