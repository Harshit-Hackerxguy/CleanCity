const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const SEED_PATH = path.join(__dirname, 'data', 'seed.json');
const DATA_PATH = path.join(__dirname, 'data', 'data.json');

class Store {
  constructor() {
    this.reports = [];
    this.users = [];
    this.activities = [];
    this._load();
  }

  _load() {
    try {
      if (fs.existsSync(DATA_PATH)) {
        const raw = fs.readFileSync(DATA_PATH, 'utf-8');
        const data = JSON.parse(raw);
        this.reports = data.reports || [];
        this.users = data.users || [];
        this.activities = data.activities || [];
      } else {
        const raw = fs.readFileSync(SEED_PATH, 'utf-8');
        const data = JSON.parse(raw);
        this.reports = data.reports || [];
        this.users = data.users || [];
        this.activities = data.activities || [];
        this._save();
      }
    } catch (err) {
      console.error('Store load error:', err.message);
      this.reports = [];
      this.users = [];
      this.activities = [];
    }
  }

  _save() {
    try {
      const data = JSON.stringify({
        reports: this.reports,
        users: this.users,
        activities: this.activities
      }, null, 2);
      fs.writeFileSync(DATA_PATH, data, 'utf-8');
    } catch (err) {
      console.error('Store save error:', err.message);
    }
  }

  // Reports
  getAllReports(filters = {}) {
    let results = [...this.reports];
    if (filters.severity) {
      const sevs = Array.isArray(filters.severity) ? filters.severity : [filters.severity];
      results = results.filter(r => sevs.includes(r.severity));
    }
    if (filters.status) {
      const stats = Array.isArray(filters.status) ? filters.status : [filters.status];
      results = results.filter(r => stats.includes(r.status));
    }
    return results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  getReport(id) {
    return this.reports.find(r => r.id === id) || null;
  }

  createReport({ latitude, longitude, imageURL, severity, description, createdBy }) {
    const report = {
      id: 'rpt-' + uuidv4().slice(0, 8),
      latitude,
      longitude,
      imageURL: imageURL || '',
      severity: severity || 'medium',
      description: description || '',
      status: 'reported',
      createdAt: new Date().toISOString(),
      createdBy: createdBy || 'usr-demo',
      claimedBy: null,
      claimedAt: null,
      completedAt: null
    };
    this.reports.push(report);

    // Update user stats
    const user = this.getUser(createdBy);
    if (user) {
      user.reportsCount = (user.reportsCount || 0) + 1;
      user.points = (user.points || 0) + 10;
      this._checkBadges(user);
    }

    // Add activity
    const userName = user ? user.name : 'Someone';
    this._addActivity('report', report.id, createdBy, `${userName} reported a ${severity} severity spot`);

    this._save();
    return report;
  }

  claimReport(reportId, userId) {
    const report = this.getReport(reportId);
    if (!report) return { error: 'Report not found' };
    if (report.status !== 'reported') return { error: 'Report is not available for claiming' };

    report.status = 'in-progress';
    report.claimedBy = userId;
    report.claimedAt = new Date().toISOString();

    const user = this.getUser(userId);
    if (user) {
      user.points = (user.points || 0) + 5;
    }

    const userName = user ? user.name : 'Someone';
    this._addActivity('claim', reportId, userId, `${userName} claimed a cleanup spot`);

    this._save();
    return report;
  }

  completeReport(reportId, userId) {
    const report = this.getReport(reportId);
    if (!report) return { error: 'Report not found' };
    if (report.status !== 'in-progress') return { error: 'Report is not in progress' };

    report.status = 'cleaned';
    report.completedAt = new Date().toISOString();

    const user = this.getUser(userId);
    if (user) {
      user.cleanupsCount = (user.cleanupsCount || 0) + 1;
      user.points = (user.points || 0) + 25;
      this._checkBadges(user);
    }

    const userName = user ? user.name : 'Someone';
    this._addActivity('complete', reportId, userId, `${userName} completed a cleanup! 🎉`);

    this._save();
    return report;
  }

  // Users
  getAllUsers() {
    return [...this.users].sort((a, b) => (b.points || 0) - (a.points || 0));
  }

  getUser(id) {
    return this.users.find(u => u.id === id) || null;
  }

  getOrCreateUser(id, name) {
    let user = this.getUser(id);
    if (!user) {
      user = {
        id,
        name: name || 'Anonymous',
        email: '',
        avatar: '🌍',
        points: 0,
        reportsCount: 0,
        cleanupsCount: 0,
        badges: []
      };
      this.users.push(user);
      this._save();
    }
    return user;
  }

  // Stats
  getStats() {
    const total = this.reports.length;
    const reported = this.reports.filter(r => r.status === 'reported').length;
    const inProgress = this.reports.filter(r => r.status === 'in-progress').length;
    const cleaned = this.reports.filter(r => r.status === 'cleaned').length;
    const highSeverity = this.reports.filter(r => r.severity === 'high').length;
    const mediumSeverity = this.reports.filter(r => r.severity === 'medium').length;
    const lowSeverity = this.reports.filter(r => r.severity === 'low').length;

    return { total, reported, inProgress, cleaned, highSeverity, mediumSeverity, lowSeverity };
  }

  // Activities
  getActivities(limit = 20) {
    return [...this.activities]
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit);
  }

  _addActivity(type, reportId, userId, message) {
    this.activities.push({
      id: 'act-' + uuidv4().slice(0, 8),
      type,
      reportId,
      userId,
      message,
      timestamp: new Date().toISOString()
    });
  }

  _checkBadges(user) {
    if (!user.badges) user.badges = [];
    const badges = user.badges;

    if (user.reportsCount >= 1 && !badges.includes('first-report')) badges.push('first-report');
    if (user.reportsCount >= 5 && !badges.includes('scout')) badges.push('scout');
    if (user.cleanupsCount >= 1 && !badges.includes('first-cleanup')) badges.push('first-cleanup');
    if (user.cleanupsCount >= 10 && !badges.includes('city-hero')) badges.push('city-hero');
    if (user.points >= 500 && !badges.includes('eco-warrior')) badges.push('eco-warrior');
    if (user.points >= 100 && !badges.includes('rising-star')) badges.push('rising-star');
  }

  // Reset to seed data
  reset() {
    const raw = fs.readFileSync(SEED_PATH, 'utf-8');
    const data = JSON.parse(raw);
    this.reports = data.reports || [];
    this.users = data.users || [];
    this.activities = data.activities || [];
    this._save();
  }
}

module.exports = new Store();
