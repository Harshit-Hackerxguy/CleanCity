import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import StatsCards from '../components/dashboard/StatsCards';
import Charts from '../components/dashboard/Charts';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import Leaderboard from '../components/dashboard/Leaderboard';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { api } from '../utils/api';
import { useSocket } from '../context/SocketContext';
import './DashboardPage.css';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { socket } = useSocket();

  useEffect(() => {
    loadData();
  }, []);

  // Real-time updates
  useEffect(() => {
    if (!socket) return;
    const refresh = () => loadData();
    socket.on('report:created', refresh);
    socket.on('report:updated', refresh);
    return () => {
      socket.off('report:created', refresh);
      socket.off('report:updated', refresh);
    };
  }, [socket]);

  async function loadData() {
    try {
      const [statsRes, activitiesRes, usersRes] = await Promise.all([
        api.getStats(),
        api.getActivities(10),
        api.getUsers()
      ]);
      setStats(statsRes.data);
      setActivities(activitiesRes.data);
      setUsers(usersRes.data);
    } catch (err) {
      console.error('Dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="container">
          <LoadingSkeleton type="card" count={4} />
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="container">
        <motion.div
          className="dashboard-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="page-title">📊 Dashboard</h1>
          <p className="page-subtitle">Real-time community cleanup progress</p>
        </motion.div>

        <div className="dashboard-content">
          <StatsCards stats={stats} />
          <Charts stats={stats} />
          <div className="dashboard-bottom">
            <ActivityFeed activities={activities} />
            <Leaderboard users={users} />
          </div>
        </div>
      </div>
    </div>
  );
}
