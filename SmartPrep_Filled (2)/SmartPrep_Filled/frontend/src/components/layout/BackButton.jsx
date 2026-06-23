import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function BackButton({ to, label = 'Back' }) {
	const navigate = useNavigate();

	const handleClick = () => {
		if (to) navigate(to);
		else navigate(-1);
	};

	return (
		<motion.button
			className="back-btn"
			onClick={handleClick}
			initial={{ opacity: 0, x: -20 }}
			animate={{ opacity: 1, x: 0 }}
			whileHover={{ x: -4 }}
			whileTap={{ scale: 0.95 }}
			aria-label="Go back"
		>
			<ArrowLeft size={18} />
			<span>{label}</span>
		</motion.button>
	);
}
