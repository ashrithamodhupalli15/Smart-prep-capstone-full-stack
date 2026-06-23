exports.dailyTasks = (req, res) => {
	const tasks = [
		{ id: 1, title: 'Read UPSC current affairs summary', status: 'pending', priority: 'high', tag: 'Current Affairs', color: '#ef4444', dueDate: '2026-06-22', type: 'reading' },
		{ id: 2, title: 'Complete Banking aptitude practice test', status: 'in-progress', priority: 'medium', tag: 'Banking', color: '#f59e0b', dueDate: '2026-06-22', type: 'quiz' },
		{ id: 3, title: 'Review Science PDF notes', status: 'completed', priority: 'low', tag: 'Science', color: '#22c55e', dueDate: '2026-06-21', type: 'review' },
		{ id: 4, title: 'Watch Kubernetes video lesson', status: 'pending', priority: 'high', tag: 'DevOps', color: '#8b5cf6', dueDate: '2026-06-23', type: 'video' },
		{ id: 5, title: 'Solve 20 coding problems', status: 'pending', priority: 'medium', tag: 'Coding', color: '#06b6d4', dueDate: '2026-06-24', type: 'coding' },
		{ id: 6, title: 'Revise History chapter 5', status: 'in-progress', priority: 'low', tag: 'History', color: '#ec4899', dueDate: '2026-06-25', type: 'reading' }
	];

	const upcomingExams = [
		{ id: 1, title: 'SSC CGL Mock Test', date: '2026-06-28', daysLeft: 6 },
		{ id: 2, title: 'Banking PO Prelims', date: '2026-07-05', daysLeft: 13 },
		{ id: 3, title: 'UPSC Prelims Practice', date: '2026-07-12', daysLeft: 20 }
	];

	const assignments = [
		{ id: 1, title: 'Docker Containerization Project', due: '2026-06-24', status: 'pending' },
		{ id: 2, title: 'Essay on Climate Change', due: '2026-06-26', status: 'in-progress' }
	];

	const studyGoals = [
		{ id: 1, title: 'Complete DevOps Track', progress: 72, target: 100 },
		{ id: 2, title: 'Daily 3-hour study', progress: 62, target: 100 },
		{ id: 3, title: '50 mock tests this month', progress: 24, target: 50 }
	];

	const reminders = [
		{ id: 1, text: 'Pomodoro break in 5 minutes', time: '10:25 AM' },
		{ id: 2, text: 'Group study session at 4 PM', time: '4:00 PM' },
		{ id: 3, text: 'Submit assignment before midnight', time: '11:59 PM' }
	];

	res.json({ tasks, upcomingExams, assignments, studyGoals, reminders });
};

const validateVideoUrl = (url) => {
	const pattern = /^https:\/\/(www\.)?(youtube\.com\/embed\/|player\.vimeo\.com\/video\/)/;
	return pattern.test(url);
};

exports.getVideoLesson = (req, res) => {
	const allLessons = [
		{
			id: 'k8s-pods',
			title: 'Kubernetes Pods Explained',
			category: 'DevOps',
			subject: 'Kubernetes',
			url: 'https://www.youtube.com/embed/d6WC5n9G_sM',
			duration: '15 mins',
			notesUrl: '/notes/kubernetes-pods.pdf',
			transcript: 'Welcome to Kubernetes Pods. A Pod is the smallest deployable unit in Kubernetes, consisting of one or more containers sharing network and storage resources.'
		},
		{
			id: 'docker-intro',
			title: 'Docker Introduction & Setup',
			category: 'DevOps',
			subject: 'Docker',
			url: 'https://www.youtube.com/embed/3c-iKanevFE',
			duration: '12 mins',
			notesUrl: '/notes/docker-intro.pdf',
			transcript: 'Docker allows you to build, package, ship, and run applications as lightweight containers that work identical in dev and prod environment.'
		},
		{
			id: 'upsc-polity',
			title: 'Indian Polity - Preamble & Constitution Basics',
			category: 'UPSC',
			subject: 'Polity',
			url: 'https://www.youtube.com/embed/PzL5h4P42Q8',
			duration: '22 mins',
			notesUrl: '/notes/upsc-polity.pdf',
			transcript: 'The Preamble is the key to open the mind of the makers of the Indian Constitution, stating the goals of Justice, Liberty, Equality, and Fraternity.'
		},
		{
			id: 'upsc-history',
			title: 'Indian History - Indus Valley Civilization',
			category: 'UPSC',
			subject: 'History',
			url: 'https://www.youtube.com/embed/5a2qH4p3Nq8',
			duration: '18 mins',
			notesUrl: '/notes/upsc-history.pdf',
			transcript: 'Discover the drainage systems, urban planning, granaries, and trade networks of Harappa, Mohenjo-daro, and other Indus Valley sites.'
		},
		{
			id: 'ssc-english',
			title: 'English Grammar - Active & Passive Voice',
			category: 'SSC',
			subject: 'English',
			url: 'https://www.youtube.com/embed/m639_6vS8Kk',
			duration: '14 mins',
			notesUrl: '/notes/ssc-english.pdf',
			transcript: 'Understand the subject-object conversions, changes in tenses, and common errors when transforming active voice to passive voice in SSC questions.'
		},
		{
			id: 'banking-quant',
			title: 'Quantitative Aptitude - Speed Math Simplification',
			category: 'Banking',
			subject: 'Aptitude',
			url: 'https://www.youtube.com/embed/Q47H8W4h5u0',
			duration: '25 mins',
			notesUrl: '/notes/banking-quant.pdf',
			transcript: 'Master approximation methods, percentage fractions, Vedic multiplication tricks, and BODMAS rules to solve simplification problems in under 15 seconds.'
		},
		{
			id: 'railway-science',
			title: 'General Science - Light Reflection & Refraction',
			category: 'Railway',
			subject: 'Physics',
			url: 'https://www.youtube.com/embed/8-W714FjW88',
			duration: '16 mins',
			notesUrl: '/notes/railway-science.pdf',
			transcript: 'Review light behavior, mirror formulas, magnification ratios, lens power, and refraction laws for CBSE Class 10 RRB preparation.'
		},
		{
			id: 'gk-questions',
			title: 'General Knowledge - Important History & Geography GK',
			category: 'General',
			subject: 'GK',
			url: 'https://www.youtube.com/embed/tGvL_8Gg-mU',
			duration: '10 mins',
			notesUrl: '/notes/gk-questions.pdf',
			transcript: 'An overview of high-yield General Knowledge trivia, national symbols, world capitals, river routes, and historical milestones.'
		}
	];

	// Validate URLs
	const validatedLessons = allLessons.filter(lesson => {
		const isValid = validateVideoUrl(lesson.url);
		if (!isValid) {
			console.warn(`Invalid video URL found and filtered out: ${lesson.url}`);
		}
		return isValid;
	});

	res.json(validatedLessons);
};
