import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import PageLoader from '../components/layout/PageLoader';
import ErrorCard from '../components/ui/ErrorCard';
import DashboardCharts from '../components/dashboard/DashboardCharts';
import CircularProgress from '../components/ui/CircularProgress';

export default function Analytics() {
	const [summary, setSummary] = useState(null);
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		api.get('/analytics/summary')
			.then((r) => setSummary(r.data))
			.catch(() => setError('Could not load analytics'))
			.finally(() => setLoading(false));
	}, []);

	if (loading) return <PageLoader message="Loading analytics..." />;
	if (error) return <ErrorCard title="Analytics unavailable" message={error} onRetry={() => window.location.reload()} />;

	return (
		<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
			<h2>📊 Analytics Dashboard</h2>
			<div className="progress-circles" style={{ margin: '24px 0' }}>
				<CircularProgress label="Weekly" value={summary.weeklyProgress?.[6] || 90} />
				<CircularProgress label="Monthly" value={summary.monthlyProgress} color="#06b6d4" />
				<CircularProgress label="Course" value={summary.courseCompletion} color="#22c55e" />
				<CircularProgress label="Skills" value={summary.skillProgress} color="#f59e0b" />
			</div>
			<DashboardCharts data={summary} />
		</motion.div>
	);
}
