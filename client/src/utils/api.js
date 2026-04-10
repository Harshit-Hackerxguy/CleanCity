import { API_BASE } from './constants';

async function request(url, options = {}) {
  const config = {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options
  };
  
  // Don't set Content-Type for FormData
  if (options.body instanceof FormData) {
    delete config.headers['Content-Type'];
  }
  
  const res = await fetch(`${API_BASE}${url}`, config);
  const data = await res.json();
  
  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  
  return data;
}

export const api = {
  // Reports
  getReports: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.severity) params.set('severity', filters.severity.join(','));
    if (filters.status) params.set('status', filters.status.join(','));
    const qs = params.toString();
    return request(`/api/reports${qs ? '?' + qs : ''}`);
  },
  
  getReport: (id) => request(`/api/reports/${id}`),
  
  createReport: (formData) => request('/api/reports', {
    method: 'POST',
    body: formData,
    headers: {}
  }),
  
  claimReport: (id, userId) => request(`/api/reports/${id}/claim`, {
    method: 'PATCH',
    body: JSON.stringify({ userId })
  }),
  
  completeReport: (id, userId) => request(`/api/reports/${id}/complete`, {
    method: 'PATCH',
    body: JSON.stringify({ userId })
  }),
  
  // Users
  getUsers: () => request('/api/users'),
  getUser: (id) => request(`/api/users/${id}`),
  getStats: () => request('/api/users/stats'),
  getActivities: (limit = 20) => request(`/api/users/activities?limit=${limit}`),
  registerUser: (userId, name) => request('/api/users/register', {
    method: 'POST',
    body: JSON.stringify({ userId, name })
  })
};
