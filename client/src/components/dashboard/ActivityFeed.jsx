import { motion } from 'framer-motion';
import './ActivityFeed.css';

export default function ActivityFeed({ activities }) {
  const getTypeIcon = (type) => {
    switch (type) {
      case 'report': return '📍';
      case 'claim': return '🧹';
      case 'complete': return '✅';
      default: return '📋';
    }
  };

  const getTypeClass = (type) => {
    switch (type) {
      case 'report': return 'type-report';
      case 'claim': return 'type-claim';
      case 'complete': return 'type-complete';
      default: return '';
    }
  };

  const timeAgo = (dateStr) => {
    const now = new Date();
    const date = new Date(dateStr);
    const seconds = Math.floor((now - date) / 1000);

    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="activity-feed glass-card">
      <h3 className="feed-title">Recent Activity</h3>
      <div className="feed-list">
        {(!activities || activities.length === 0) && (
          <p className="feed-empty">No recent activity</p>
        )}
        {activities?.map((activity, index) => (
          <motion.div
            key={activity.id}
            className={`feed-item ${getTypeClass(activity.type)}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <span className="feed-icon">{getTypeIcon(activity.type)}</span>
            <div className="feed-content">
              <p className="feed-message">{activity.message}</p>
              <span className="feed-time">{timeAgo(activity.timestamp)}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
