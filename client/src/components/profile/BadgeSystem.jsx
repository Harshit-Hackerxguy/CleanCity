import { motion } from 'framer-motion';
import { BADGE_CONFIG } from '../../utils/constants';
import './BadgeSystem.css';

export default function BadgeSystem({ userBadges = [] }) {
  const allBadges = Object.entries(BADGE_CONFIG);

  return (
    <div className="badge-system glass-card">
      <h3 className="badge-title">🏅 Badges</h3>
      <div className="badge-grid">
        {allBadges.map(([key, badge], index) => {
          const unlocked = userBadges.includes(key);
          return (
            <motion.div
              key={key}
              className={`badge-item ${unlocked ? 'unlocked' : 'locked'}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ scale: 1.05 }}
            >
              <span className="badge-icon">{badge.icon}</span>
              <span className="badge-name">{badge.name}</span>
              <span className="badge-desc">{badge.description}</span>
              {!unlocked && <div className="badge-lock">🔒</div>}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
