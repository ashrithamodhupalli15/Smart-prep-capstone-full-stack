import api from './api';

export const fetchExams = async () => {
	const response = await api.get('/quiz/list');
	return response.data;
};

export const fetchQuestions = async () => {
	const response = await api.get('/quiz/questions');
	return response.data;
};

export const submitAnswers = async (answers) => {
	const response = await api.post('/quiz/submit', { answers });
	return response.data;
};
