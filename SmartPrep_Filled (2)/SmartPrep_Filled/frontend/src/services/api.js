import axios from 'axios';

const api = axios.create({
	baseURL: '/api',
	headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
	const token = window.localStorage.getItem('smartprep_token');
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

export default api;
