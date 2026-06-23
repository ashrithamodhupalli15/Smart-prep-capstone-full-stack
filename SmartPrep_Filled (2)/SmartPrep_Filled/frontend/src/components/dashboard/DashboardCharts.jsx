import { motion } from 'framer-motion';
import {
	ResponsiveContainer, AreaChart, Area, BarChart, Bar,
	XAxis, YAxis, Tooltip, CartesianGrid, RadarChart,
	PolarGrid, PolarAngleAxis, Radar
} from 'recharts';

const tooltipStyle = {
	background: 'rgba(15, 10, 30, 0.95)',
	border: '1px solid rgba(139, 92, 246, 0.3)',
	borderRadius: '12px',
	color: '#e6e6ff'
};

export default function DashboardCharts({ data }) {
	if (!data) return null;

	return (
		<div className="charts-grid">
			<motion.div className="chart-card glass" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
				<h4>📊 Learning Hours</h4>
				<ResponsiveContainer width="100%" height={200}>
					<AreaChart data={data.learningHours}>
						<defs>
							<linearGradient id="hoursGrad" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.8} />
								<stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
							</linearGradient>
						</defs>
						<CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
						<XAxis dataKey="day" stroke="#9090aa" fontSize={12} />
						<YAxis stroke="#9090aa" fontSize={12} />
						<Tooltip contentStyle={tooltipStyle} />
						<Area type="monotone" dataKey="hours" stroke="#8b5cf6" fill="url(#hoursGrad)" animationDuration={1500} />
					</AreaChart>
				</ResponsiveContainer>
			</motion.div>

			<motion.div className="chart-card glass" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
				<h4>🎯 Daily Practice</h4>
				<ResponsiveContainer width="100%" height={200}>
					<BarChart data={data.dailyPractice}>
						<CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
						<XAxis dataKey="day" stroke="#9090aa" fontSize={12} />
						<YAxis stroke="#9090aa" fontSize={12} />
						<Tooltip contentStyle={tooltipStyle} />
						<Bar dataKey="score" fill="#06b6d4" radius={[8, 8, 0, 0]} animationDuration={1500} />
					</BarChart>
				</ResponsiveContainer>
			</motion.div>

			<motion.div className="chart-card glass" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
				<h4>📈 Weekly Growth</h4>
				<ResponsiveContainer width="100%" height={200}>
					<AreaChart data={data.weeklyGrowth}>
						<defs>
							<linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor="#22c55e" stopOpacity={0.8} />
								<stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
							</linearGradient>
						</defs>
						<CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
						<XAxis dataKey="week" stroke="#9090aa" fontSize={12} />
						<YAxis stroke="#9090aa" fontSize={12} />
						<Tooltip contentStyle={tooltipStyle} />
						<Area type="monotone" dataKey="growth" stroke="#22c55e" fill="url(#growthGrad)" animationDuration={1500} />
					</AreaChart>
				</ResponsiveContainer>
			</motion.div>

			<motion.div className="chart-card glass" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
				<h4>🎯 Accuracy by Subject</h4>
				<ResponsiveContainer width="100%" height={200}>
					<RadarChart data={data.accuracy}>
						<PolarGrid stroke="rgba(255,255,255,0.1)" />
						<PolarAngleAxis dataKey="subject" stroke="#9090aa" fontSize={11} />
						<Radar dataKey="value" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} animationDuration={1500} />
						<Tooltip contentStyle={tooltipStyle} />
					</RadarChart>
				</ResponsiveContainer>
			</motion.div>

			<motion.div className="chart-card glass chart-wide" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
				<h4>📝 Mock Test Scores</h4>
				<ResponsiveContainer width="100%" height={200}>
					<BarChart data={data.mockTestScores}>
						<CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
						<XAxis dataKey="test" stroke="#9090aa" fontSize={12} />
						<YAxis stroke="#9090aa" fontSize={12} domain={[0, 100]} />
						<Tooltip contentStyle={tooltipStyle} />
						<Bar dataKey="score" fill="#ec4899" radius={[8, 8, 0, 0]} animationDuration={1500} />
					</BarChart>
				</ResponsiveContainer>
			</motion.div>
		</div>
	);
}
