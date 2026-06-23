exports.listExams = (req, res) => {
	const exams = [
		{ id: 1, name: 'UPSC', difficulty: 'Hard', category: 'Civil Services' },
		{ id: 2, name: 'SSC', difficulty: 'Medium', category: 'Staff Selection' },
		{ id: 3, name: 'Banking', difficulty: 'Medium', category: 'Finance' },
		{ id: 4, name: 'Railway', difficulty: 'Easy', category: 'Railway Recruitment' }
	];
	res.json({ exams });
};

exports.getQuestions = (req, res) => {
	const sampleQuestions = [
		{
			id: 1,
			question: 'What is the capital of India?',
			options: ['Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
			answer: 'Delhi',
			explanation: 'New Delhi is the capital of India.'
		},
		{
			id: 2,
			question: 'Which exam is held for civil services?',
			options: ['UPSC', 'SSC', 'IBPS', 'CAPF'],
			answer: 'UPSC',
			explanation: 'UPSC conducts the Civil Services Examination.'
		}
	];
	res.json({ questions: sampleQuestions });
};

exports.submitQuiz = (req, res) => {
	const { answers } = req.body;
	const total = answers?.length || 0;
	const score = answers.filter((item) => item.correct).length;
	res.json({ total, score, passed: score >= Math.ceil(total * 0.6), submittedAt: new Date().toISOString() });
};
