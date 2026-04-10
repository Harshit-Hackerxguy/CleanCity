import { motion } from 'framer-motion';
import { HiDocumentReport, HiClock, HiCheckCircle, HiExclamation } from 'react-icons/hi';
import './StatsCards.css';

export default function StatsCards({ stats }) {
  const cards = [
    {
      label: 'Total Reports',
      value: stats?.total || 0,
      icon: <HiDocumentReport />,
      color: 'blue',
      description: 'All submissions'
    },
    {
      label: 'Active Reports',
      value: stats?.reported || 0,
      icon: <HiExclamation />,
      color: 'orange',
      description: 'Awaiting cleanup'
    },
    {
      label: 'In Progress',
      value: stats?.inProgress || 0,
      icon: <HiClock />,
      color: 'yellow',
      description: 'Being cleaned'
    },
    {
      label: 'Cleaned',
      value: stats?.cleaned || 0,
      icon: <HiCheckCircle />,
      color: 'green',
      description: 'Successfully resolved'
    }
  ];

  return (
    <div className="stats-grid">
      {cards.map((card, index) => (
        <motion.div
          key={card.label}
          className={`stat-card glass-card stat-${card.color}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
        >
          <div className="stat-icon-wrapper">
            {card.icon}
          </div>
          <div className="stat-content">
            <motion.span
              className="stat-value"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.3, type: 'spring', stiffness: 200 }}
            >
              {card.value}
            </motion.span>
            <span className="stat-label">{card.label}</span>
            <span className="stat-desc">{card.description}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
