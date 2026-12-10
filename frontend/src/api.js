const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const TOKEN_KEY = 'oaktech_admin_token';

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setStoredToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage quota/privacy mode errors
  }
}

async function request(path, { method = 'GET', json, form, query } = {}) {
  const url = new URL(`${API_BASE}${path}`, window.location.origin);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, String(value));
      }
    }
  }

  const headers = {};
  const token = getStoredToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const options = {
    method,
    credentials: 'include',
    headers,
  };

  if (form) {
    options.body = form;
  } else if (json !== undefined) {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(json);
  }

  const finalUrl = API_BASE ? url.toString() : `${url.pathname}${url.search}`;
  const response = await fetch(finalUrl, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && path !== '/api/auth/login') {
      setStoredToken('');
    }
    const error = new Error(data.error || 'Request failed');
    error.status = response.status;
    throw error;
  }

  return data;
}

export function mediaUrl(path) {
  if (!path) return '';
  if (/^(https?:\/\/|data:image\/)/i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, '');
  return API_BASE ? `${API_BASE}/${clean}` : `/${clean}`;
}

export const api = {
  site: () => request('/api/site'),
  software: (query) => request('/api/software', { query }),
  softwareItem: (id) => request(`/api/software/${encodeURIComponent(id)}`),
  download: (id) => request(`/api/software/${encodeURIComponent(id)}/download`),
  services: () => request('/api/services'),
  enquiry: (json) => request('/api/enquiries', { method: 'POST', json }),

  login: async (json) => {
    const data = await request('/api/auth/login', { method: 'POST', json });
    if (data.token) setStoredToken(data.token);
    return data;
  },
  logout: async () => {
    try {
      await request('/api/auth/logout', { method: 'POST', json: {} });
    } finally {
      setStoredToken('');
    }
  },
  me: () => request('/api/auth/me'),

  stats: () => request('/api/admin/stats'),
  adminSoftware: () => request('/api/admin/software'),
  saveSoftware: (form, id) =>
    id
      ? request(`/api/admin/software/${encodeURIComponent(id)}`, { method: 'PUT', form })
      : request('/api/admin/software', { method: 'POST', form }),
  deleteSoftware: (id) =>
    request(`/api/admin/software/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  adminServices: () => request('/api/admin/services'),
  saveService: (json, id) =>
    id
      ? request(`/api/admin/services/${encodeURIComponent(id)}`, { method: 'PUT', json })
      : request('/api/admin/services', { method: 'POST', json }),
  deleteService: (id) =>
    request(`/api/admin/services/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  enquiries: () => request('/api/admin/enquiries'),
  updateEnquiryStatus: (id, status) =>
    request(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      json: { status },
    }),
  deleteEnquiry: (id) =>
    request(`/api/admin/enquiries/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  settings: () => request('/api/admin/settings'),
  saveSettings: (json) => request('/api/admin/settings', { method: 'PUT', json }),
  changePassword: (json) => request('/api/admin/password', { method: 'POST', json }),
};
