import { motion } from 'framer-motion';
import { getUser } from '../services/authService';
import { useGamification } from '../contexts/GamificationContext';
import EmptyState from '../components/ui/EmptyState';
import { Link } from 'react-router-dom';

export default function Profile() {
	const user = getUser();
	const { xp, coins, streak, badges } = useGamification();

	if (!user) {
		return (
			<EmptyState
				icon="👤"
				title="Not logged in"
				message="Login to view your profile and track your progress!"
				actionLabel="Login Now"
				onAction={() => { window.location.href = '/login'; }}
			/>
		);
	}

	return (
		<motion.div
			className="card"
			style={{ maxWidth: 720 }}
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
		>
			<div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
				<div style={{
					width: 64, height: 64, borderRadius: '50%',
					background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
					display: 'flex', alignItems: 'center', justifyContent: 'center',
					fontSize: '1.8rem', fontWeight: 800
				}}>
					{user.name?.[0]?.toUpperCase() || 'B'}
				</div>
				<div>
					<h2 style={{ margin: 0 }}>{user.name}</h2>
					<p style={{ margin: '4px 0 0', color: 'var(--text-muted)' }}>{user.email}</p>
					<span style={{
						padding: '2px 10px', borderRadius: 999, fontSize: '0.75rem',
						background: 'rgba(139, 92, 246, 0.15)', color: 'var(--accent-light)', fontWeight: 600
					}}>{user.role}</span>
				</div>
			</div>

			<div className="stats-grid" style={{ marginBottom: 24 }}>
				<div className="stat-card glass"><span className="stat-icon">⭐</span><span className="stat-value">{xp}</span><span className="stat-label">XP Points</span></div>
				<div className="stat-card glass"><span className="stat-icon">🪙</span><span className="stat-value">{coins}</span><span className="stat-label">Coins</span></div>
				<div className="stat-card glass"><span className="stat-icon">🔥</span><span className="stat-value">{streak}</span><span className="stat-label">Day Streak</span></div>
			</div>

			{badges?.length > 0 && (
				<div style={{ marginBottom: 24 }}>
					<h3>🏅 Badges</h3>
					<div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
						{badges.map((b) => (
							<div key={b.id} className="glass" style={{ padding: '12px 16px', borderRadius: 12, textAlign: 'center' }}>
								<span style={{ fontSize: '1.5rem' }}>{b.icon}</span>
								<div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{b.name}</div>
							</div>
						))}
					</div>
				</div>
			)}

			<div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
				<Link to="/games" className="btn-primary">Play Games 🎮</Link>
				<Link to="/dashboard" className="btn-secondary">View Dashboard</Link>
			</div>
		</motion.div>
	);
}
