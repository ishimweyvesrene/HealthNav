import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'http://10.0.2.2:8080/api/v1';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// MVC Controller Logic: Intercept requests to add Auth Token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor for Error Handling (Standard Format)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle Unauthorized (e.g., redirect to login)
      console.log('Session expired');
    }
    return Promise.reject(error);
  }
);

export const facilityService = {
  search: (lat, lng, serviceId, insuranceId) =>
    api.get('/facilities/search', { params: { lat, lng, serviceId, insuranceId } }),
  getDetails: (id) => api.get(`/facilities/${id}`),
};

export const masterDataService = {
  getServices: () => api.get('/services'),
  getInsurance: () => api.get('/insurance'),
};

export const appointmentService = {
  book: (data) => api.post('/appointments', data),
  getDetails: (ref) => api.get(`/appointments/${ref}`),
};

export default api;
