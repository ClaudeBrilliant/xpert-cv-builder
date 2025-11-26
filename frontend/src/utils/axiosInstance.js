import axios from 'axios';
import { BASE_URL } from './apiPath';

// Create a custom Axios instance
const axiosInstance = axios.create({
  baseURL: BASE_URL || 'http://localhost:5000/api', // Backend base URL
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// attach JWT token automatically if user is logged in
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem('token');
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// handle expired tokens globally
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Session expired — logging out...");
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    else if (error.response?.status === 500) {
        console.error("Server error:", error.response.data?.message || error.message);
    }
    else if (error.code === 'ECONNABORTED') {
        console.error("Request timed out. Please try again.");
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
