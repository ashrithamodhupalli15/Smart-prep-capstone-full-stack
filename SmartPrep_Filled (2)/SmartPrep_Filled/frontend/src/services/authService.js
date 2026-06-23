import api from './api';

export const login = async (credentials) => {
	const response = await api.post('/auth/login', credentials);
	return response.data;
};

export const register = async (payload) => {
	const response = await api.post('/auth/register', payload);
	return response.data;
};

export const logout = () => {
	window.localStorage.removeItem('smartprep_token');
	window.localStorage.removeItem('smartprep_user');
};

export const saveSession = ({ token, user }) => {
	window.localStorage.setItem('smartprep_token', token);
	window.localStorage.setItem('smartprep_user', JSON.stringify(user));
};

export const getUser = () => {
	const data = window.localStorage.getItem('smartprep_user');
	return data ? JSON.parse(data) : null;
};
