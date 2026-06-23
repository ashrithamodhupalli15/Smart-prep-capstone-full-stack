import { motion } from 'framer-motion';

export default function AnimatedButton({ children, icon: Icon, onClick, variant = 'primary', className = '' }) {
	return (
		<motion.button
			className={`btn-${variant} ripple-btn ${className}`}
			onClick={onClick}
			whileHover={{ scale: 1.03, y: -2 }}
			whileTap={{ scale: 0.97 }}
		>
			{Icon && <Icon size={18} />}
			{children}
		</motion.button>
	);
}
