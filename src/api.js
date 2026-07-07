import axios from 'axios';

const API = axios.create({
  baseURL: 'https://auth-system-x6nu.onrender.com/api'',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Log all requests
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('📤 Request:', config.method.toUpperCase(), config.url);
    console.log('📤 Data:', config.data);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Log all responses
API.interceptors.response.use(
  (response) => {
    console.log('📥 Response:', response.status, response.config.url);
    return response;
  },
  async (error) => {
    console.error('❌ Response error:', error.response?.status, error.response?.data);
    
    if (error.response?.status === 401) {
      const refresh = localStorage.getItem('refresh');
      if (refresh) {
        try {
          console.log('🔄 Refreshing token...');
          const res = await axios.post('http://127.0.0.1:8000/api/token/refresh/', {
            refresh: refresh
          });
          localStorage.setItem('access', res.data.access);
          error.config.headers.Authorization = `Bearer ${res.data.access}`;
          return axios(error.config);
        } catch (e) {
          console.error('Refresh failed');
          localStorage.clear();
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export default API;
