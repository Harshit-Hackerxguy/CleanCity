export const API_BASE = '';

export const SEVERITY_CONFIG = {
  low: { label: 'Low', color: '#00ff88', bg: 'rgba(0,255,136,0.1)', icon: '🟢' },
  medium: { label: 'Medium', color: '#ff8800', bg: 'rgba(255,136,0,0.1)', icon: '🟠' },
  high: { label: 'High', color: '#ff3355', bg: 'rgba(255,51,85,0.1)', icon: '🔴' }
};

export const STATUS_CONFIG = {
  reported: { label: 'Reported', color: '#3366ff', icon: '📋' },
  'in-progress': { label: 'In Progress', color: '#ff8800', icon: '🔧' },
  cleaned: { label: 'Cleaned', color: '#00ff88', icon: '✅' }
};

export const BADGE_CONFIG = {
  'first-report': { name: 'First Report', icon: '📝', description: 'Submitted your first report' },
  'scout': { name: 'Scout', icon: '🔍', description: 'Submitted 5 reports' },
  'first-cleanup': { name: 'First Cleanup', icon: '🧹', description: 'Completed your first cleanup' },
  'city-hero': { name: 'City Hero', icon: '🦸', description: 'Completed 10 cleanups' },
  'eco-warrior': { name: 'Eco Warrior', icon: '🌿', description: 'Earned 500 points' },
  'rising-star': { name: 'Rising Star', icon: '⭐', description: 'Earned 100 points' }
};

export const MAP_DEFAULT = {
  center: [22.5, 78.9],
  zoom: 5
};

export const POINTS = {
  report: 10,
  claim: 5,
  complete: 25
};
