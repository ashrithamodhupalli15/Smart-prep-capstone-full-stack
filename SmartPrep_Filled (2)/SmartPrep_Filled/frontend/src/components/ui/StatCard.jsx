import { motion } from 'framer-motion';
import useAnimatedCounter from '../../hooks/useAnimatedCounter';

export default function StatCard({ icon, label, value, suffix = '', delay = 0, color = '#8b5cf6' }) {
	const numericValue = typeof value === 'number' ? value : parseInt(String(value).replace(/\D/g, ''), 10) || 0;
	const animated = useAnimatedCounter(numericValue);
	const display = typeof value === 'number' ? animated : value;

	return (
		<motion.div
			className="stat-card glass"
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay, duration: 0.5 }}
			whileHover={{ y: -8, boxShadow: `0 20px 40px ${color}33` }}
			style={{ '--stat-color': color }}
		>
			<div className="stat-card-glow" />
			<span className="stat-icon">{icon}</span>
			<span className="stat-value">{display}{suffix}</span>
			<span className="stat-label">{label}</span>
		</motion.div>
	);
}
