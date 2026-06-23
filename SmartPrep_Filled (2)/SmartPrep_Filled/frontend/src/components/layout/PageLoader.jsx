import { motion } from 'framer-motion';

export default function PageLoader({ message = 'Loading your awesome content...' }) {
	return (
		<div className="page-loader" role="status" aria-live="polite">
			<motion.div
				className="loader-ring"
				animate={{ rotate: 360 }}
				transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
			/>
			<motion.p
				initial={{ opacity: 0 }}
				animate={{ opacity: [0.4, 1, 0.4] }}
				transition={{ duration: 1.5, repeat: Infinity }}
			>
				{message}
			</motion.p>
		</div>
	);
}
