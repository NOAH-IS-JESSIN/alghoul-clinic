import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
});

// Add a request interceptor to attach token if we had one
// For now, we will simulate auth by sending a user_id header or param
// But since we are mocking auth, we might just store user_id in localStorage

export default api;
