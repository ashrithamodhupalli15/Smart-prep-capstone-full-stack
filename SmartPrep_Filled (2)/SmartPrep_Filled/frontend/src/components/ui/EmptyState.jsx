import { motion } from 'framer-motion';

export default function EmptyState({ icon = '📭', title, message, actionLabel, onAction }) {
	return (
		<motion.div
			className="empty-state"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
		>
			<div className="empty-state-icon">{icon}</div>
			<h3>{title}</h3>
			<p>{message}</p>
			{actionLabel && onAction && (
				<button className="btn-primary" onClick={onAction}>{actionLabel}</button>
			)}
		</motion.div>
	);
}
