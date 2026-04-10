import './LoadingSkeleton.css';

export default function LoadingSkeleton({ type = 'card', count = 1 }) {
  const items = Array.from({ length: count }, (_, i) => i);

  if (type === 'card') {
    return (
      <div className="skeleton-grid">
        {items.map(i => (
          <div key={i} className="skeleton-card">
            <div className="skeleton-line skeleton-title"></div>
            <div className="skeleton-line skeleton-text"></div>
            <div className="skeleton-line skeleton-text short"></div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'map') {
    return (
      <div className="skeleton-map">
        <div className="skeleton-shimmer"></div>
        <div className="skeleton-map-text">Loading map...</div>
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className="skeleton-list">
        {items.map(i => (
          <div key={i} className="skeleton-list-item">
            <div className="skeleton-avatar"></div>
            <div className="skeleton-list-content">
              <div className="skeleton-line skeleton-text"></div>
              <div className="skeleton-line skeleton-text short"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
}
