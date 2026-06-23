const aiResponses = {
	planner: 'Based on your progress, focus on Kubernetes today (45 min), then a 20-min Docker quiz. Take a 5-min break every 25 minutes! 🍅',
	doubt: 'Great question! Think of Docker as a lunchbox — it keeps your app and everything it needs together, separate from other lunchboxes on the same table (the server).',
	quiz: 'Here are 3 sample questions:\n1. What does CI/CD stand for?\n2. Which command lists Docker containers?\n3. What is a Kubernetes Pod?',
	interview: 'Tell me about a time you solved a tricky bug. Structure: Situation → Action → Result. Keep it under 2 minutes!',
	roadmap: 'Week 1-2: Linux basics → Week 3-4: Docker → Week 5-6: Kubernetes → Week 7-8: CI/CD → Week 9-10: Mock interviews',
	resume: 'Strong points: clear project descriptions. Improve: add metrics (e.g., "reduced deploy time by 40%") and action verbs.',
	coding: 'Try breaking the problem into smaller steps. Start with input/output examples, then write pseudocode before coding.',
	flashcards: 'Q: What is a container?\nA: A lightweight, standalone package with everything needed to run an app.',
	notes: '## Docker Summary\n- Image = blueprint\n- Container = running instance\n- Dockerfile = build instructions',
	recommendations: 'You scored low on Networking — try the "Network Ninja" mini-game and watch the TCP/IP video lesson!'
};

exports.handleAiRequest = (req, res) => {
	const { feature, prompt } = req.body;
	const key = (feature || 'doubt').toLowerCase();
	const response = aiResponses[key] || aiResponses.doubt;

	res.json({
		feature: key,
		prompt: prompt || '',
		response,
		timestamp: new Date().toISOString()
	});
};

exports.listFeatures = (req, res) => {
	res.json([
		{ id: 'planner', name: 'AI Study Planner', icon: '📅', description: 'Personalized daily study schedule' },
		{ id: 'doubt', name: 'AI Doubt Solver', icon: '💡', description: 'Get instant answers to your questions' },
		{ id: 'quiz', name: 'AI Quiz Generator', icon: '📝', description: 'Generate practice quizzes on any topic' },
		{ id: 'interview', name: 'AI Interview Practice', icon: '🎤', description: 'Mock interview with feedback' },
		{ id: 'roadmap', name: 'AI Roadmap Generator', icon: '🗺️', description: 'Custom learning path for your goals' },
		{ id: 'resume', name: 'AI Resume Analyzer', icon: '📄', description: 'Improve your resume with AI tips' },
		{ id: 'coding', name: 'AI Coding Assistant', icon: '💻', description: 'Help with coding problems' },
		{ id: 'flashcards', name: 'AI Flashcards', icon: '🃏', description: 'Auto-generate study flashcards' },
		{ id: 'notes', name: 'AI Notes Generator', icon: '📓', description: 'Summarize topics into notes' },
		{ id: 'recommendations', name: 'AI Study Recommendations', icon: '🎯', description: 'Smart suggestions based on progress' }
	]);
};
