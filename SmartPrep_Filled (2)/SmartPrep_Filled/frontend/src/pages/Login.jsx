import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login, saveSession } from '../services/authService';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, AlertCircle } from 'lucide-react';
import AnimatedButton from '../components/ui/AnimatedButton';

export default function Login() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const validateForm = () => {
		if (!email.trim() || !password.trim()) {
			setError('Please fill in all fields.');
			return false;
		}
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			setError('Please enter a valid email address.');
			return false;
		}
		if (password.length < 6) {
			setError('Password must be at least 6 characters long.');
			return false;
		}
		return true;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError(null);

		if (!validateForm()) return;

		setLoading(true);
		try {
			const data = await login({ email: email.trim(), password });
			if (data.token) {
				saveSession({ token: data.token, user: data.user });
				navigate('/dashboard');
			} else {
				setError('Invalid response from server.');
			}
		} catch (err) {
			setError(err.response?.data?.message || 'Login failed. Please check your credentials and database connection.');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="auth-page-container">
			<motion.div
				className="card auth-card glass"
				initial={{ opacity: 0, y: 30 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4 }}
			>
				<div className="auth-header">
					<h2>Welcome Back</h2>
					<p className="subtitle">Login to access your personalized planner and AI tutor.</p>
				</div>

				{error && (
					<motion.div
						className="error-card auth-error"
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						style={{ margin: '0 0 16px 0', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left' }}
					>
						<AlertCircle size={18} className="error-card-icon" style={{ margin: 0 }} />
						<span style={{ fontSize: '0.85rem' }}>{error}</span>
					</motion.div>
				)}

				<form onSubmit={handleSubmit} className="auth-form">
					<div className="input-group-wrapper">
						<label htmlFor="login-email">Email Address</label>
						<div className="input-with-icon">
							<Mail className="input-icon" size={18} />
							<input
								id="login-email"
								type="email"
								placeholder="name@example.com"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								disabled={loading}
								aria-label="Email address"
								required
							/>
						</div>
					</div>

					<div className="input-group-wrapper">
						<label htmlFor="login-password">Password</label>
						<div className="input-with-icon">
							<Lock className="input-icon" size={18} />
							<input
								id="login-password"
								type="password"
								placeholder="••••••••"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								disabled={loading}
								aria-label="Password"
								required
							/>
						</div>
					</div>

					<AnimatedButton
						icon={LogIn}
						type="submit"
						disabled={loading}
						style={{ width: '100%', marginTop: 8 }}
					>
						{loading ? 'Signing in...' : 'Login'}
					</AnimatedButton>
				</form>

				<div className="auth-footer">
					<p>Don't have an account? <Link to="/register">Create one here</Link></p>
				</div>
			</motion.div>
		</div>
	);
}
