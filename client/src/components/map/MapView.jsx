import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.markercluster';
import { useEffect, useRef } from 'react';
import { SEVERITY_CONFIG, MAP_DEFAULT } from '../../utils/constants';
import './MapView.css';

// Custom marker icons
function createMarkerIcon(severity) {
  const colors = {
    low: '#00ff88',
    medium: '#ff8800',
    high: '#ff3355'
  };
  const color = colors[severity] || colors.medium;
  
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="marker-pin" style="--marker-color: ${color}">
        <div class="marker-dot"></div>
      </div>
      <div class="marker-pulse" style="--marker-color: ${color}"></div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -20]
  });
}

function MarkerClusterGroup({ reports, onClaim, onComplete, userId }) {
  const map = useMap();
  const clusterRef = useRef(null);
  const popupReportRef = useRef(null);

  useEffect(() => {
    if (clusterRef.current) {
      map.removeLayer(clusterRef.current);
    }

    const cluster = L.markerClusterGroup({
      maxClusterRadius: 50,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      iconCreateFunction: (clstr) => {
        const count = clstr.getChildCount();
        let size = 'small';
        if (count > 10) size = 'medium';
        if (count > 50) size = 'large';
        return L.divIcon({
          html: `<div><span>${count}</span></div>`,
          className: `marker-cluster marker-cluster-${size}`,
          iconSize: L.point(40, 40)
        });
      }
    });

    reports.forEach(report => {
      const marker = L.marker([report.latitude, report.longitude], {
        icon: createMarkerIcon(report.severity)
      });

      // We'll bind a simple popup with report info
      const popupContent = document.createElement('div');
      popupContent.className = 'marker-popup-content';
      
      const severityCfg = SEVERITY_CONFIG[report.severity];
      
      popupContent.innerHTML = `
        <div class="popup-inner">
          ${report.imageURL ? `<div class="popup-image"><img src="${report.imageURL}" alt="Report" /></div>` : ''}
          <div class="popup-body">
            <div class="popup-header">
              <span class="severity-badge ${report.severity}">${severityCfg?.icon || ''} ${severityCfg?.label || report.severity}</span>
              <span class="status-badge ${report.status}"><span class="status-dot ${report.status}"></span>${report.status === 'in-progress' ? 'In Progress' : report.status.charAt(0).toUpperCase() + report.status.slice(1)}</span>
            </div>
            <p class="popup-description">${report.description || 'No description provided'}</p>
            <div class="popup-meta">
              <span>📍 ${report.latitude.toFixed(4)}, ${report.longitude.toFixed(4)}</span>
              <span>📅 ${new Date(report.createdAt).toLocaleDateString()}</span>
            </div>
            <div class="popup-actions" id="popup-actions-${report.id}"></div>
          </div>
        </div>
      `;

      const popup = L.popup({ maxWidth: 320, minWidth: 280, closeButton: true }).setContent(popupContent);
      marker.bindPopup(popup);

      marker.on('popupopen', () => {
        popupReportRef.current = report;
        const actionsContainer = document.getElementById(`popup-actions-${report.id}`);
        if (actionsContainer) {
          actionsContainer.innerHTML = '';
          if (report.status === 'reported') {
            const claimBtn = document.createElement('button');
            claimBtn.className = 'btn btn-primary btn-sm popup-btn';
            claimBtn.innerHTML = '🧹 Claim for Cleanup';
            claimBtn.onclick = () => {
              onClaim(report.id, userId);
              map.closePopup();
            };
            actionsContainer.appendChild(claimBtn);
          } else if (report.status === 'in-progress' && report.claimedBy === userId) {
            const completeBtn = document.createElement('button');
            completeBtn.className = 'btn btn-primary btn-sm popup-btn';
            completeBtn.innerHTML = '✅ Mark as Cleaned';
            completeBtn.onclick = () => {
              onComplete(report.id, userId);
              map.closePopup();
            };
            actionsContainer.appendChild(completeBtn);
          } else if (report.status === 'in-progress') {
            const infoEl = document.createElement('span');
            infoEl.className = 'popup-claimed-info';
            infoEl.textContent = '🔧 Claimed by a volunteer';
            actionsContainer.appendChild(infoEl);
          } else if (report.status === 'cleaned') {
            const infoEl = document.createElement('span');
            infoEl.className = 'popup-cleaned-info';
            infoEl.textContent = '✅ This spot has been cleaned!';
            actionsContainer.appendChild(infoEl);
          }
        }
      });

      cluster.addLayer(marker);
    });

    map.addLayer(cluster);
    clusterRef.current = cluster;

    return () => {
      if (clusterRef.current) {
        map.removeLayer(clusterRef.current);
      }
    };
  }, [reports, map, onClaim, onComplete, userId]);

  return null;
}

function HeatmapLayer({ reports, visible }) {
  const map = useMap();
  const heatLayerRef = useRef(null);

  useEffect(() => {
    if (!visible) {
      if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current);
        heatLayerRef.current = null;
      }
      return;
    }

    // Dynamically import leaflet.heat
    import('leaflet.heat').then(() => {
      if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current);
      }

      const severityWeight = { low: 0.3, medium: 0.6, high: 1.0 };
      const points = reports.map(r => [
        r.latitude,
        r.longitude,
        severityWeight[r.severity] || 0.5
      ]);

      heatLayerRef.current = L.heatLayer(points, {
        radius: 35,
        blur: 25,
        maxZoom: 15,
        max: 1.0,
        gradient: {
          0.2: '#00ff88',
          0.5: '#ff8800',
          1.0: '#ff3355'
        }
      }).addTo(map);
    });

    return () => {
      if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current);
        heatLayerRef.current = null;
      }
    };
  }, [reports, visible, map]);

  return null;
}

function LocationPicker({ active, onSelect }) {
  const map = useMap();

  useEffect(() => {
    if (!active) return;

    const handler = (e) => {
      onSelect(e.latlng);
    };

    map.on('click', handler);
    map.getContainer().style.cursor = 'crosshair';

    return () => {
      map.off('click', handler);
      map.getContainer().style.cursor = '';
    };
  }, [active, map, onSelect]);

  return null;
}

function FlyToLocation({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, zoom || 13, { duration: 1.5 });
    }
  }, [center, zoom, map]);
  return null;
}

export default function MapView({ 
  reports, 
  onClaim, 
  onComplete, 
  userId,
  pickingLocation, 
  onLocationPicked,
  showHeatmap,
  flyTo
}) {
  return (
    <MapContainer
      center={MAP_DEFAULT.center}
      zoom={MAP_DEFAULT.zoom}
      className="map-container"
      zoomControl={true}
      attributionControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />

      <MarkerClusterGroup
        reports={reports}
        onClaim={onClaim}
        onComplete={onComplete}
        userId={userId}
      />

      <HeatmapLayer reports={reports} visible={showHeatmap} />
      <LocationPicker active={pickingLocation} onSelect={onLocationPicked} />
      {flyTo && <FlyToLocation center={flyTo.center} zoom={flyTo.zoom} />}
    </MapContainer>
  );
}
