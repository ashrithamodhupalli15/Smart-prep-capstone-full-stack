import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Navbar from '../Navbar';
import BackButton from './BackButton';
import ErrorBoundary from './ErrorBoundary';

export default function Layout({ children }) {
	const location = useLocation();
	const showBack = location.pathname !== '/';

	return (
		<div className="app-layout">
			<Navbar />
			<main className="main-content">
				{showBack && (
					<div className="back-btn-container">
						<BackButton />
					</div>
				)}
				<ErrorBoundary>
					<AnimatePresence mode="wait">
						<motion.div
							key={location.pathname}
							initial={{ opacity: 0, x: 30 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: -30 }}
							transition={{ duration: 0.3, ease: 'easeInOut' }}
							className="page-content"
						>
							{children}
						</motion.div>
					</AnimatePresence>
				</ErrorBoundary>
			</main>
		</div>
	);
}
