import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiMap, HiChartBar, HiUser } from 'react-icons/hi';
import { useSocket } from '../../context/SocketContext';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();
  const { connected } = useSocket();

  const navLinks = [
    { to: '/', label: 'Home', icon: null },
    { to: '/map', label: 'Map', icon: <HiMap /> },
    { to: '/dashboard', label: 'Dashboard', icon: <HiChartBar /> },
    { to: '/profile', label: 'Profile', icon: <HiUser /> }
  ];

  return (
    <motion.nav
      className="navbar glass-card"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo">🌿</span>
          <span className="navbar-title">CleanCity</span>
        </Link>

        <div className="navbar-links">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar-link ${location.pathname === link.to ? 'active' : ''}`}
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          <div className={`connection-indicator ${connected ? 'connected' : 'disconnected'}`}>
            <span className="connection-dot"></span>
            <span className="connection-label">{connected ? 'Live' : 'Offline'}</span>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
