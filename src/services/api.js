import axios from 'axios';

const apiClient = axios.create({ baseURL: 'http://localhost:8080/api' });

apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// --- AUTH ---
export const signup = (data) => apiClient.post('/auth/signup', data);
export const login = (data) => apiClient.post('/auth/login', data);

// --- BOOKMARKS ---
export const getBookmarks = (page = 0, size = 5, sort = 'addedTime,desc', searchTerm = '') => {
  const [sortBy, sortDir] = sort.split(',');
  const searchParam = searchTerm ? `&searchTerm=${searchTerm}` : '';
  return apiClient.get(`/bookmarks?page=${page}&size=${size}&sortBy=${sortBy}&sortDir=${sortDir}${searchParam}`);
};
export const addBookmark = (data) => apiClient.post('/bookmarks', data);
export const updateBookmark = (id, data) => apiClient.put(`/bookmarks/${id}`, data);
export const deleteBookmark = (id) => apiClient.delete(`/bookmarks/${id}`);