exports.getNotifications = (req, res) => {
	const notifications = [
		{ id: 1, type: 'assignment', title: 'Docker Assignment Due', message: 'Submit your containerization project by 6 PM today!', time: '2h ago', read: false, icon: '📝' },
		{ id: 2, type: 'exam', title: 'Kubernetes Mock Test', message: 'Your scheduled mock test starts in 3 hours.', time: '3h ago', read: false, icon: '📋' },
		{ id: 3, type: 'motivation', title: 'Daily Motivation', message: 'Small steps every day lead to big victories! 🌟', time: '5h ago', read: true, icon: '💪' },
		{ id: 4, type: 'streak', title: 'Streak Alert!', message: 'You are on a 7-day streak! Do not break it today! 🔥', time: '1d ago', read: true, icon: '🔥' },
		{ id: 5, type: 'achievement', title: 'Achievement Unlocked!', message: 'You earned the "Quiz Master" badge! 🏆', time: '2d ago', read: true, icon: '🏆' }
	];
	res.json(notifications);
};

exports.markRead = (req, res) => {
	res.json({ id: req.params.id, read: true });
};
