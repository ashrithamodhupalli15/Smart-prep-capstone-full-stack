import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X } from 'lucide-react';
import api from '../../services/api';

export default function NotificationCenter() {
	const [open, setOpen] = useState(false);
	const [notifications, setNotifications] = useState([]);
	const unread = notifications.filter((n) => !n.read).length;

	useEffect(() => {
		api.get('/notifications').then((r) => setNotifications(r.data)).catch(() => {
			setNotifications([
				{ id: 1, type: 'motivation', title: 'You got this!', message: 'Keep learning, champion! 🌟', time: 'now', read: false, icon: '💪' }
			]);
		});
	}, []);

	const markRead = (id) => {
		setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
		api.patch(`/notifications/${id}/read`).catch(() => {});
	};

	return (
		<div className="notification-center">
			<motion.button
				className="notification-bell"
				onClick={() => setOpen(!open)}
				whileTap={{ scale: 0.9 }}
				aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
			>
				<Bell size={20} />
				{unread > 0 && <span className="notification-badge">{unread}</span>}
			</motion.button>

			<AnimatePresence>
				{open && (
					<motion.div
						className="notification-panel glass"
						initial={{ opacity: 0, y: -10, scale: 0.95 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -10, scale: 0.95 }}
					>
						<div className="notification-header">
							<h4>Notifications</h4>
							<button onClick={() => setOpen(false)} aria-label="Close notifications"><X size={18} /></button>
						</div>
						<div className="notification-list">
							{notifications.map((n) => (
								<motion.div
									key={n.id}
									className={`notification-item ${n.read ? 'read' : ''}`}
									onClick={() => markRead(n.id)}
									whileHover={{ x: 4 }}
								>
									<span className="notification-item-icon">{n.icon}</span>
									<div>
										<strong>{n.title}</strong>
										<p>{n.message}</p>
										<small>{n.time}</small>
									</div>
								</motion.div>
							))}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
