
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Footer from '../components/Footer';

export default function Home() {
	return (
		<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
			<Hero />
			<section style={{ marginTop: 32 }}>
				<Features />
			</section>
			<motion.section
				className="card"
				style={{ marginTop: 32 }}
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
			>
				<h2>Why Choose SmartPrep? 🚀</h2>
				<ul style={{ listStyleType: 'none', padding: 0, display: 'grid', gap: 12 }}>
					{[
						'🤖 AI-powered personalized learning paths',
						'📝 Mock tests with instant feedback',
						'📊 Track progress with beautiful analytics',
						'🎮 Fun games, rewards & spin wheel',
						'🏆 Leaderboards, badges & daily streaks',
						'📚 Offline study materials & video lessons'
					].map((item, i) => (
						<motion.li
							key={item}
							initial={{ opacity: 0, x: -20 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ delay: i * 0.1 }}
							viewport={{ once: true }}
							style={{ fontSize: '1.05rem' }}
						>
							{item}
						</motion.li>
					))}
				</ul>
				<div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
					<Link to="/dashboard" className="btn-primary">Go to Dashboard</Link>
					<Link to="/games" className="btn-secondary">Play Games 🎮</Link>
					<Link to="/ai-hub" className="btn-secondary">Try AI Hub ✨</Link>
				</div>
			</motion.section>
			<Footer />
		</motion.div>
	);
}
