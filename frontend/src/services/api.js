import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API calls
export const authAPI = {
  signup: (username, email, password) =>
    apiClient.post('/auth/signup', { username, email, password }),
  login: (username_or_email, password) =>
    apiClient.post('/auth/login', { username_or_email, password }),
  verifyToken: (token) =>
    apiClient.post('/auth/verify-token', { token }),
  requestVerification: (email) =>
    apiClient.post('/auth/otp/request', { email }),
  verifyCode: (email, otp) =>
    apiClient.post('/auth/otp/verify', { email, otp }),
};

export const kpiAPI = {
  getKPIs: () => apiClient.get('/kpis'),
  getOverview: () => apiClient.get('/kpis/overview'),
};

export const agentAPI = {
  ask: (question) =>
    apiClient.post('/agent/ask', { question }),
};

export default apiClient;
