import { motion } from 'framer-motion';

export default function CircularProgress({ label, value, size = 100, color = '#8b5cf6', delay = 0 }) {
	const radius = (size - 12) / 2;
	const circumference = 2 * Math.PI * radius;
	const offset = circumference - (value / 100) * circumference;

	return (
		<motion.div
			className="circular-progress"
			initial={{ opacity: 0, scale: 0.8 }}
			animate={{ opacity: 1, scale: 1 }}
			transition={{ delay, duration: 0.6 }}
		>
			<svg width={size} height={size}>
				<circle
					cx={size / 2}
					cy={size / 2}
					r={radius}
					fill="none"
					stroke="rgba(255,255,255,0.08)"
					strokeWidth="8"
				/>
				<motion.circle
					cx={size / 2}
					cy={size / 2}
					r={radius}
					fill="none"
					stroke={color}
					strokeWidth="8"
					strokeLinecap="round"
					strokeDasharray={circumference}
					initial={{ strokeDashoffset: circumference }}
					animate={{ strokeDashoffset: offset }}
					transition={{ duration: 1.5, delay: delay + 0.2, ease: 'easeOut' }}
					transform={`rotate(-90 ${size / 2} ${size / 2})`}
				/>
			</svg>
			<div className="circular-progress-label">
				<span className="circular-value">{value}%</span>
				<span className="circular-text">{label}</span>
			</div>
		</motion.div>
	);
}
