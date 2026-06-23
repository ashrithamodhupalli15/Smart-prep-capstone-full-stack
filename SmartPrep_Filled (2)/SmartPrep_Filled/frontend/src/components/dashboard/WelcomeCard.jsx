import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import AnimatedButton from '../ui/AnimatedButton';
import { Zap } from 'lucide-react';

export default function WelcomeCard({ userName = 'Bhavya' }) {
	const particles = Array.from({ length: 20 }, (_, i) => i);

	return (
		<motion.div
			className="welcome-card"
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8 }}
		>
			<div className="welcome-bg-gradient" />
			<div className="welcome-glow" />
			{particles.map((i) => (
				<motion.span
					key={i}
					className="particle"
					initial={{ opacity: 0 }}
					animate={{
						opacity: [0.2, 0.8, 0.2],
						y: [0, -30, 0],
						x: [0, (i % 2 ? 15 : -15), 0]
					}}
					transition={{ duration: 3 + i * 0.2, repeat: Infinity, delay: i * 0.1 }}
					style={{ left: `${5 + i * 4.5}%`, top: `${20 + (i % 5) * 12}%` }}
				/>
			))}
			<div className="welcome-content">
				<motion.h1
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.3 }}
				>
					Welcome back, {userName} 👋
				</motion.h1>
				<motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
					Ready to level up today? Your streak is on fire! 🔥
				</motion.p>
			</div>
		</motion.div>
	);
}

export function DailyChallenge({ challenge }) {
	const navigate = useNavigate();
	if (!challenge) return null;

	return (
		<motion.div
			className="daily-challenge glass"
			initial={{ opacity: 0, x: -20 }}
			animate={{ opacity: 1, x: 0 }}
			whileHover={{ scale: 1.02 }}
		>
			<div className="challenge-badge">🎯 Daily Challenge</div>
			<h3>{challenge.title}</h3>
			<p>{challenge.description}</p>
			<div className="challenge-meta">
				<span>⭐ +{challenge.xpReward} XP</span>
				<span>Difficulty: {challenge.difficulty}</span>
			</div>
			<AnimatedButton icon={Zap} onClick={() => navigate('/games')}>
				Start Challenge
			</AnimatedButton>
		</motion.div>
	);
}

export function ActivityTimeline({ activities = [] }) {
	return (
		<div className="activity-timeline glass">
			<h3>Recent Activity</h3>
			<div className="timeline-list">
				{activities.map((item, i) => (
					<motion.div
						key={item.id}
						className="timeline-item"
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: i * 0.1 }}
					>
						<span className="timeline-icon">{item.icon}</span>
						<div>
							<p>{item.text}</p>
							<small>{item.time}</small>
						</div>
					</motion.div>
				))}
			</div>
		</div>
	);
}

export function LeaderboardPreview({ leaderboard = [] }) {
	const medals = { gold: '🥇', silver: '🥈', bronze: '🥉' };

	return (
		<div className="leaderboard-preview glass">
			<h3>🏆 Top Students</h3>
			<div className="leaderboard-list">
				{leaderboard.map((entry, i) => (
					<motion.div
						key={entry.rank}
						className={`leaderboard-item ${entry.isYou ? 'is-you' : ''}`}
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.08 }}
						whileHover={{ x: 6 }}
					>
						<span className="leaderboard-rank">
							{entry.medal ? medals[entry.medal] : `#${entry.rank}`}
						</span>
						<span className="leaderboard-name">{entry.name}{entry.isYou ? ' (You)' : ''}</span>
						<span className="leaderboard-xp">{entry.xp} XP</span>
					</motion.div>
				))}
			</div>
		</div>
	);
}
