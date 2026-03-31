import axios from 'axios';

const DEFAULT_API_BASE = 'http://127.0.0.1:8000';

export const API_BASE = import.meta.env.VITE_API_URL || DEFAULT_API_BASE;
export const WS_BASE = import.meta.env.VITE_WS_URL || API_BASE.replace(/^http/, 'ws');

export const API_FALLBACK = API_BASE.includes('127.0.0.1')
  ? 'http://localhost:8000'
  : API_BASE.includes('localhost')
    ? 'http://127.0.0.1:8000'
    : '';

export const apiCandidates = [API_BASE, API_FALLBACK].filter(Boolean);

export const createApiClient = (baseURL) => axios.create({
  baseURL,
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' }
});

export const apiClient = createApiClient(API_BASE);
