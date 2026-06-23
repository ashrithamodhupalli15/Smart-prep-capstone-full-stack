exports.dashboardSummary = (req, res) => {
	const userName = req.user?.name || 'Bhavya';
	const summary = {
		userName,
		studyHours: 24,
		completedLessons: 18,
		courses: 6,
		todayGoal: 75,
		todayGoalProgress: 62,
		studyStreak: 7,
		mockTests: 12,
		rank: 42,
		xpPoints: 2450,
		coins: 380,
		quizScores: [72, 85, 91, 78, 88, 94, 82],
		weeklyProgress: [60, 70, 75, 80, 82, 85, 90],
		monthlyProgress: 68,
		courseCompletion: 72,
		skillProgress: 58,
		learningHours: [
			{ day: 'Mon', hours: 2.5 },
			{ day: 'Tue', hours: 3.2 },
			{ day: 'Wed', hours: 1.8 },
			{ day: 'Thu', hours: 4.0 },
			{ day: 'Fri', hours: 2.1 },
			{ day: 'Sat', hours: 3.5 },
			{ day: 'Sun', hours: 2.8 }
		],
		dailyPractice: [
			{ day: 'Mon', score: 65 },
			{ day: 'Tue', score: 72 },
			{ day: 'Wed', score: 78 },
			{ day: 'Thu', score: 85 },
			{ day: 'Fri', score: 80 },
			{ day: 'Sat', score: 92 },
			{ day: 'Sun', score: 88 }
		],
		weeklyGrowth: [
			{ week: 'W1', growth: 12 },
			{ week: 'W2', growth: 18 },
			{ week: 'W3', growth: 25 },
			{ week: 'W4', growth: 32 }
		],
		accuracy: [
			{ subject: 'Docker', value: 85 },
			{ subject: 'K8s', value: 72 },
			{ subject: 'Linux', value: 90 },
			{ subject: 'CI/CD', value: 68 },
			{ subject: 'Cloud', value: 78 }
		],
		mockTestScores: [
			{ test: 'Test 1', score: 72 },
			{ test: 'Test 2', score: 78 },
			{ test: 'Test 3', score: 85 },
			{ test: 'Test 4', score: 91 }
		],
		recentActivity: [
			{ id: 1, text: 'Completed Docker Quiz', icon: '✔', time: '2h ago' },
			{ id: 2, text: 'Finished Kubernetes Module', icon: '✔', time: '5h ago' },
			{ id: 3, text: 'Earned DevOps Badge', icon: '✔', time: '1d ago' },
			{ id: 4, text: 'Completed AI Assignment', icon: '✔', time: '2d ago' }
		],
		dailyChallenge: {
			title: 'Speed Round: 10 Docker Commands',
			description: 'Name 10 essential Docker commands in under 3 minutes!',
			xpReward: 50,
			difficulty: 'Medium'
		},
		leaderboard: [
			{ rank: 1, name: 'Aarav', xp: 3200, medal: 'gold' },
			{ rank: 2, name: 'Priya', xp: 2980, medal: 'silver' },
			{ rank: 3, name: 'Rohan', xp: 2750, medal: 'bronze' },
			{ rank: 4, name: 'Sneha', xp: 2600, medal: null },
			{ rank: 5, name: userName, xp: 2450, medal: null, isYou: true }
		],
		lastSession: { course: 'Kubernetes Basics', lesson: 'Pods & Services', progress: 65 }
	};
	res.json(summary);
};
