import { Link } from 'react-router-dom';

export default function Hero() {
	return (
		<section className="hero card">
			<div>
				<p style={{ color: '#d8b4fe', fontWeight: 700, letterSpacing: '0.16em' }}>DevOps-Based Competitive Exam Preparation Platform</p>
				<h1>Prepare for competitive exams with structured learning, online tests, progress tracking, and automated DevOps deployment.</h1>
				<div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginTop: '20px' }}>
					<Link className="button" to="/register">Get Started</Link>
					<Link className="button" to="/quiz">Explore Exams</Link>
				</div>
			</div>
		</section>
	);
}
