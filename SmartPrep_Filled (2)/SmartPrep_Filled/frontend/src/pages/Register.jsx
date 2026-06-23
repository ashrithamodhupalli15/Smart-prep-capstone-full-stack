import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register, saveSession } from '../services/authService';
import { motion } from 'framer-motion';
import { User, Mail, Lock, LogIn, AlertCircle } from 'lucide-react';
import AnimatedButton from '../components/ui/AnimatedButton';

export default function Register() {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const validateForm = () => {
		if (!name.trim() || !email.trim() || !password.trim()) {
			setError('Please fill in all fields.');
			return false;
		}
		if (name.trim().length < 2) {
			setError('Full name must be at least 2 characters long.');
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
			const data = await register({ name: name.trim(), email: email.trim(), password });
			if (data.token) {
				saveSession({ token: data.token, user: data.user });
				navigate('/dashboard');
			} else {
				setError('Invalid response from server.');
			}
		} catch (err) {
			setError(err.response?.data?.message || 'Registration failed. Please try again later.');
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
					<h2>Create Account</h2>
					<p className="subtitle">Join SmartPrep to access interactive games and analytics.</p>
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
						<label htmlFor="reg-name">Full Name</label>
						<div className="input-with-icon">
							<User className="input-icon" size={18} />
							<input
								id="reg-name"
								type="text"
								placeholder="John Doe"
								value={name}
								onChange={(e) => setName(e.target.value)}
								disabled={loading}
								aria-label="Full name"
								required
							/>
						</div>
					</div>

					<div className="input-group-wrapper">
						<label htmlFor="reg-email">Email Address</label>
						<div className="input-with-icon">
							<Mail className="input-icon" size={18} />
							<input
								id="reg-email"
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
						<label htmlFor="reg-password">Password</label>
						<div className="input-with-icon">
							<Lock className="input-icon" size={18} />
							<input
								id="reg-password"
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
						{loading ? 'Creating account...' : 'Create Account'}
					</AnimatedButton>
				</form>

				<div className="auth-footer">
					<p>Already have an account? <Link to="/login">Login here</Link></p>
				</div>
			</motion.div>
		</div>
	);
}
