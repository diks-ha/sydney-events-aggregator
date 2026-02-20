import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

// Events API
export const eventsApi = {
    getAll: (params) => api.get('/events', { params }),
    getById: (id) => api.get(`/events/${id}`),
    import: (id, data) => api.post(`/events/import/${id}`, data),
    getStats: () => api.get('/events/stats'),
    triggerScrape: () => api.post('/events/scrape'),
};

// Leads API
export const leadsApi = {
    create: (data) => api.post('/leads', data),
    getAll: () => api.get('/leads'),
};

export default api;
