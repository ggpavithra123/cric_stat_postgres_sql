// API Service for Backend Integration
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Players API
export const playersAPI = {
  getAll: () => api.get('/players'),
  getById: (id) => api.get(`/players/${id}`),
  getByTeam: (team) => api.get(`/players/team/${team}`),
  search: (query) => api.get(`/players/search?query=${query}`),
  create: (data) => api.post('/players', data),
  update: (id, data) => api.put(`/players/${id}`, data),
  delete: (id) => api.delete(`/players/${id}`)
};

// Teams API
export const teamsAPI = {
  getAll: () => api.get('/teams'),
  getById: (id) => api.get(`/teams/${id}`),
  getByCode: (code) => api.get(`/teams/code/${code}`),
  compare: (team1, team2) => api.get(`/teams/compare/${team1}/${team2}`),
  create: (data) => api.post('/teams', data),
  update: (id, data) => api.put(`/teams/${id}`, data)
};

// Matches API
export const matchesAPI = {
  getAll: () => api.get('/matches'),
  getById: (id) => api.get(`/matches/${id}`),
  getByFormat: (format) => api.get(`/matches/format/${format}`),
  create: (data) => api.post('/matches', data),
  update: (id, data) => api.put(`/matches/${id}`, data),
  delete: (id) => api.delete(`/matches/${id}`)
};

// Payments API
export const paymentsAPI = {
  getConfig: () => api.get('/payments/config'),
  createCheckoutSession: (data) => api.post('/payments/create-checkout-session', data),
  createPaymentIntent: (data) => api.post('/payments/create-payment-intent', data),
  verifyPayment: (paymentIntentId) => api.get(`/payments/verify-payment/${paymentIntentId}`),
  getSessionDetails: (sessionId) => api.get(`/payments/session/${sessionId}`)
};

export default api;



