import axios from 'axios';

const apiUrl = import.meta.env.VITE_API_BASE_URL || '/api';
const staticBase = import.meta.env.VITE_API_BASE_URL
  ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '')
  : 'http://localhost:8081';

export const API_BASE_URL = staticBase;

export const getFileUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  const formattedPath = path.startsWith('/') ? path : `/${path}`;
  return `${staticBase}${formattedPath}`;
};

const api = axios.create({ baseURL: apiUrl });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
