import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorCard({ title, message, onRetry }) {
	return (
		<motion.div
			className="error-card"
			initial={{ opacity: 0, scale: 0.95 }}
			animate={{ opacity: 1, scale: 1 }}
			role="alert"
		>
			<div className="error-card-icon">
				<AlertCircle size={48} />
			</div>
			<h3>{title}</h3>
			<p>{message}</p>
			{onRetry && (
				<button className="btn-primary" onClick={onRetry}>
					<RefreshCw size={16} /> Try Again
				</button>
			)}
		</motion.div>
	);
}
