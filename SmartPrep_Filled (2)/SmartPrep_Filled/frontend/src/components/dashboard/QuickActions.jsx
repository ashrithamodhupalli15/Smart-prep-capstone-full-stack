import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
	BookOpen, Play, FileQuestion, Zap, Code, RotateCcw, Download
} from 'lucide-react';

const actions = [
	{ label: 'Start Learning', icon: BookOpen, path: '/video-lesson', color: '#8b5cf6' },
	{ label: 'Continue Course', icon: Play, path: '/video-lesson', color: '#06b6d4' },
	{ label: 'Take Mock Test', icon: FileQuestion, path: '/quiz', color: '#f59e0b' },
	{ label: 'Daily Challenge', icon: Zap, path: '/games', color: '#ef4444' },
	{ label: 'Practice Coding', icon: Code, path: '/ai-hub', color: '#22c55e' },
	{ label: 'Resume Last Session', icon: RotateCcw, path: '/video-lesson', color: '#ec4899' },
	{ label: 'Download Notes', icon: Download, path: '/study-planner', color: '#a855f7' }
];

export default function QuickActions() {
	const navigate = useNavigate();

	return (
		<div className="quick-actions">
			<h3>Quick Actions</h3>
			<div className="quick-actions-grid">
				{actions.map((action, i) => (
					<motion.button
						key={action.label}
						className="quick-action-btn glass"
						onClick={() => navigate(action.path)}
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ delay: i * 0.05 }}
						whileHover={{ scale: 1.05, y: -4 }}
						whileTap={{ scale: 0.95 }}
						style={{ '--action-color': action.color }}
					>
						<action.icon size={22} />
						<span>{action.label}</span>
					</motion.button>
				))}
			</div>
		</div>
	);
}
