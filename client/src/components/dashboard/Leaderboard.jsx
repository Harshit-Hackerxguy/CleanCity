import { motion } from 'framer-motion';
import './Leaderboard.css';

export default function Leaderboard({ users }) {
  const getMedal = (index) => {
    const medals = ['🥇', '🥈', '🥉'];
    return medals[index] || `#${index + 1}`;
  };

  return (
    <div className="leaderboard glass-card">
      <h3 className="leaderboard-title">🏆 Top Volunteers</h3>
      <div className="leaderboard-list">
        {(!users || users.length === 0) && (
          <p className="leaderboard-empty">No volunteers yet</p>
        )}
        {users?.slice(0, 5).map((user, index) => (
          <motion.div
            key={user.id}
            className={`leaderboard-item ${index < 3 ? 'top-' + (index + 1) : ''}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <span className="lb-rank">{getMedal(index)}</span>
            <span className="lb-avatar">{user.avatar || '🌍'}</span>
            <div className="lb-info">
              <span className="lb-name">{user.name}</span>
              <span className="lb-stats">{user.cleanupsCount || 0} cleanups • {user.reportsCount || 0} reports</span>
            </div>
            <div className="lb-points">
              <span className="lb-points-value">{user.points || 0}</span>
              <span className="lb-points-label">pts</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
