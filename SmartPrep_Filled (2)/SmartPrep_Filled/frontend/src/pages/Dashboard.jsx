import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import PageLoader from '../components/layout/PageLoader';
import ErrorCard from '../components/ui/ErrorCard';
import WelcomeCard, { DailyChallenge, ActivityTimeline, LeaderboardPreview } from '../components/dashboard/WelcomeCard';
import StatCard from '../components/ui/StatCard';
import CircularProgress from '../components/ui/CircularProgress';
import QuickActions from '../components/dashboard/QuickActions';
import DashboardCharts from '../components/dashboard/DashboardCharts';
import { SkeletonGrid } from '../components/ui/SkeletonLoader';

export default function Dashboard() {
	const [summary, setSummary] = useState(null);
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(true);

	const loadSummary = () => {
		setLoading(true);
		setError(null);
		api.get('/analytics/summary')
			.then((r) => setSummary(r.data))
			.catch(() => setError('Could not load dashboard data'))
			.finally(() => setLoading(false));
	};

	useEffect(() => { loadSummary(); }, []);

	if (loading) return (
		<div className="dashboard-page">
			<SkeletonGrid count={6} />
		</div>
	);

	if (error) return (
		<div className="dashboard-page">
			<ErrorCard title="Dashboard unavailable" message={error} onRetry={loadSummary} />
		</div>
	);

	return (
		<motion.div
			className="dashboard-page"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
		>
			<WelcomeCard userName={summary.userName} />

			<div className="stats-grid">
				<StatCard icon="📚" label="Courses" value={summary.courses} delay={0.1} color="#8b5cf6" />
				<StatCard icon="🎯" label="Today's Goal" value={summary.todayGoalProgress} suffix="%" delay={0.15} color="#06b6d4" />
				<StatCard icon="🔥" label="Study Streak" value={summary.studyStreak} suffix=" days" delay={0.2} color="#ef4444" />
				<StatCard icon="📝" label="Mock Tests" value={summary.mockTests} delay={0.25} color="#f59e0b" />
				<StatCard icon="🏆" label="Rank" value={`#${summary.rank}`} delay={0.3} color="#22c55e" />
				<StatCard icon="⭐" label="XP Points" value={summary.xpPoints} delay={0.35} color="#ec4899" />
			</div>

			<div className="progress-section glass">
				<h3>Learning Progress</h3>
				<div className="progress-circles">
					<CircularProgress label="Weekly" value={summary.weeklyProgress?.[6] || 90} color="#8b5cf6" delay={0.1} />
					<CircularProgress label="Monthly" value={summary.monthlyProgress} color="#06b6d4" delay={0.2} />
					<CircularProgress label="Course" value={summary.courseCompletion} color="#22c55e" delay={0.3} />
					<CircularProgress label="Skills" value={summary.skillProgress} color="#f59e0b" delay={0.4} />
				</div>
			</div>

			<QuickActions />

			<DashboardCharts data={summary} />

			<div className="dashboard-bottom-grid">
				<ActivityTimeline activities={summary.recentActivity} />
				<DailyChallenge challenge={summary.dailyChallenge} />
				<LeaderboardPreview leaderboard={summary.leaderboard} />
			</div>
		</motion.div>
	);
}
