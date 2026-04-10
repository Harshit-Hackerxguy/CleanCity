import { useState, useEffect, useCallback } from 'react';
import { api } from '../utils/api';
import { useSocket } from '../context/SocketContext';
import toast from 'react-hot-toast';

export function useReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { socket } = useSocket();

  const fetchReports = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      const res = await api.getReports(filters);
      setReports(res.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  // Real-time updates
  useEffect(() => {
    if (!socket) return;

    const handleCreated = (report) => {
      setReports(prev => [report, ...prev]);
      toast.success('📍 New report submitted!', { duration: 3000 });
    };

    const handleUpdated = (report) => {
      setReports(prev => prev.map(r => r.id === report.id ? report : r));
      if (report.status === 'in-progress') {
        toast('🔧 A spot has been claimed for cleanup!', { icon: '🧹', duration: 3000 });
      } else if (report.status === 'cleaned') {
        toast.success('✅ A spot has been cleaned!', { duration: 3000 });
      }
    };

    socket.on('report:created', handleCreated);
    socket.on('report:updated', handleUpdated);

    return () => {
      socket.off('report:created', handleCreated);
      socket.off('report:updated', handleUpdated);
    };
  }, [socket]);

  const createReport = async (formData) => {
    const res = await api.createReport(formData);
    return res.data;
  };

  const claimReport = async (reportId, userId) => {
    const res = await api.claimReport(reportId, userId);
    return res.data;
  };

  const completeReport = async (reportId, userId) => {
    const res = await api.completeReport(reportId, userId);
    return res.data;
  };

  return { reports, loading, error, fetchReports, createReport, claimReport, completeReport };
}
