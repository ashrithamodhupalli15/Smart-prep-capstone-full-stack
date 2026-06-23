import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, Moon, Monitor, LogOut, Sparkles } from 'lucide-react';
import { getUser, logout } from '../services/authService';
import { useTheme } from '../contexts/ThemeContext';
import { useGamification } from '../contexts/GamificationContext';
import NotificationCenter from './ui/NotificationCenter';

const navLinks = [
	{ to: '/', label: 'Home' },
	{ to: '/dashboard', label: 'Dashboard' },
	{ to: '/study-planner', label: 'Planner' },
	{ to: '/video-lesson', label: 'Learn' },
	{ to: '/quiz', label: 'Exams' },
	{ to: '/games', label: 'Games' },
	{ to: '/ai-hub', label: 'AI Hub' },
	{ to: '/analytics', label: 'Analytics' }
];

export default function Navbar() {
	const user = getUser();
	const location = useLocation();
	const { theme, setTheme } = useTheme();
	const { xp, coins, streak } = useGamification();

	const handleLogout = () => {
		logout();
		window.location.href = '/login';
	};

	const cycleTheme = () => {
		const modes = ['dark', 'light', 'system'];
		const idx = modes.indexOf(theme);
		setTheme(modes[(idx + 1) % modes.length]);
	};

	const ThemeIcon = theme === 'light' ? Sun : theme === 'system' ? Monitor : Moon;

	return (
		<motion.nav
			className="navbar glass sticky-nav"
			initial={{ y: -80 }}
			animate={{ y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<Link to="/" className="navbar-brand">
				<Sparkles size={22} />
				<span>SmartPrep</span>
			</Link>

			<div className="navbar-links">
				{navLinks.map((link) => (
					<Link
						key={link.to}
						to={link.to}
						className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
					>
						{link.label}
						{location.pathname === link.to && (
							<motion.span className="nav-indicator" layoutId="nav-indicator" />
						)}
					</Link>
				))}
			</div>

			<div className="navbar-actions">
				<div className="navbar-stats" aria-label="Your stats">
					<span title="XP">⭐ {xp}</span>
					<span title="Coins">🪙 {coins}</span>
					<span title="Streak">🔥 {streak}</span>
				</div>
				<NotificationCenter />
				<button className="theme-toggle" onClick={cycleTheme} aria-label="Toggle theme">
					<ThemeIcon size={18} />
				</button>
				{user ? (
					<>
						<Link to="/profile" className="nav-profile">{user.name?.split(' ')[0] || 'Profile'}</Link>
						<button className="btn-icon" onClick={handleLogout} aria-label="Logout"><LogOut size={18} /></button>
					</>
				) : (
					<Link to="/login" className="btn-primary btn-sm">Login</Link>
				)}
			</div>
		</motion.nav>
	);
}
