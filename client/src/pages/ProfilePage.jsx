import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../context/UserContext';
import BadgeSystem from '../components/profile/BadgeSystem';
import { HiDocumentReport, HiCheckCircle, HiStar, HiLightningBolt } from 'react-icons/hi';
import './ProfilePage.css';

export default function ProfilePage() {
  const { user, refreshUser } = useUser();

  useEffect(() => {
    refreshUser();
  }, []);

  if (!user) {
    return (
      <div className="profile-page">
        <div className="container">
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  const profileStats = [
    { label: 'Reports', value: user.reportsCount || 0, icon: <HiDocumentReport />, color: 'blue' },
    { label: 'Cleanups', value: user.cleanupsCount || 0, icon: <HiCheckCircle />, color: 'green' },
    { label: 'Points', value: user.points || 0, icon: <HiStar />, color: 'orange' },
    { label: 'Badges', value: user.badges?.length || 0, icon: <HiLightningBolt />, color: 'purple' }
  ];

  return (
    <div className="profile-page">
      <div className="container">
        <motion.div
          className="profile-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="page-title">👤 Profile</h1>
          <p className="page-subtitle">Your contribution stats & badges</p>
        </motion.div>

        <div className="profile-content">
          {/* Profile Card */}
          <motion.div
            className="profile-card glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="profile-avatar-wrapper">
              <span className="profile-avatar">{user.avatar || '🌍'}</span>
              <div className="profile-level">Level {Math.floor((user.points || 0) / 50) + 1}</div>
            </div>
            <div className="profile-info">
              <h2 className="profile-name">{user.name}</h2>
              <p className="profile-id">ID: {user.id}</p>
              <div className="profile-xp-bar">
                <div className="xp-track">
                  <div 
                    className="xp-fill" 
                    style={{ width: `${Math.min(((user.points || 0) % 50) * 2, 100)}%` }}
                  ></div>
                </div>
                <span className="xp-label">{user.points || 0} XP</span>
              </div>
            </div>
          </motion.div>

          {/* Profile Stats */}
          <div className="profile-stats-grid">
            {profileStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className={`profile-stat-card glass-card-light pstat-${stat.color}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div className="pstat-icon">{stat.icon}</div>
                <span className="pstat-value">{stat.value}</span>
                <span className="pstat-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <BadgeSystem userBadges={user.badges || []} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
