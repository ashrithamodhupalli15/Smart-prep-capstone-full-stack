import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import VideoPlayer from '../components/video/VideoPlayer';
import PageLoader from '../components/layout/PageLoader';
import { Play, BookOpen, Search, Filter } from 'lucide-react';

const CATEGORIES = ['All', 'DevOps', 'UPSC', 'SSC', 'Banking', 'Railway', 'General'];

export default function VideoLesson() {
	const [lessons, setLessons] = useState([]);
	const [selectedVideo, setSelectedVideo] = useState(null);
	const [activeCategory, setActiveCategory] = useState('All');
	const [searchQuery, setSearchQuery] = useState('');
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		setLoading(true);
		api.get('/planner/video')
			.then((r) => {
				setLessons(r.data);
				if (r.data.length > 0) {
					setSelectedVideo(r.data[0]);
				}
			})
			.catch(() => {
				// Fallback list of lessons if backend is offline
				const fallbackData = [
					{
						id: 'k8s-pods',
						title: 'Kubernetes Pods Explained (Local)',
						category: 'DevOps',
						subject: 'Kubernetes',
						url: 'https://www.youtube.com/embed/d6WC5n9G_sM',
						duration: '15 mins',
						notesUrl: '#',
						transcript: 'Welcome to Kubernetes Pods. A Pod is the smallest deployable unit in Kubernetes...'
					},
					{
						id: 'docker-intro',
						title: 'Docker Introduction & Setup (Local)',
						category: 'DevOps',
						subject: 'Docker',
						url: 'https://www.youtube.com/embed/3c-iKanevFE',
						duration: '12 mins',
						notesUrl: '#',
						transcript: 'Docker is a platform for developing, shipping, and running applications in containers...'
					},
					{
						id: 'upsc-polity',
						title: 'Indian Polity - Preamble Basics (Local)',
						category: 'UPSC',
						subject: 'Polity',
						url: 'https://www.youtube.com/embed/PzL5h4P42Q8',
						duration: '22 mins',
						notesUrl: '#',
						transcript: 'The Preamble is the key to open the mind of the makers of the Constitution...'
					}
				];
				setLessons(fallbackData);
				if (fallbackData.length > 0) {
					setSelectedVideo(fallbackData[0]);
				}
			})
			.finally(() => setLoading(false));
	}, []);

	if (loading) return <PageLoader message="Loading educational video library..." />;

	// Filtered lessons list based on category and search query
	const filteredLessons = lessons.filter((lesson) => {
		const matchesCategory = activeCategory === 'All' || lesson.category === activeCategory;
		const matchesSearch = lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
			lesson.subject.toLowerCase().includes(searchQuery.toLowerCase());
		return matchesCategory && matchesSearch;
	});

	return (
		<div className="video-lesson-page">
			<motion.div
				initial={{ opacity: 0, y: -10 }}
				animate={{ opacity: 1, y: 0 }}
				className="video-page-header"
			>
				<h2>🎓 Educational Lecture Library</h2>
				<p className="subtitle">High-quality mock classes and explanations for competitive exam syllabi.</p>
			</motion.div>

			<div className="video-dashboard-layout">
				{/* Sidebar Video List */}
				<div className="video-sidebar glass">
					<div className="sidebar-filters">
						<div className="search-bar-container">
							<Search size={16} className="search-icon" />
							<input
								type="text"
								placeholder="Search subjects, lessons..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								aria-label="Search lessons"
							/>
						</div>

						<div className="category-scroll-container">
							<span className="filter-label"><Filter size={12} /> Category:</span>
							<div className="category-chips">
								{CATEGORIES.map((cat) => (
									<button
										key={cat}
										className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
										onClick={() => setActiveCategory(cat)}
									>
										{cat}
									</button>
								))}
							</div>
						</div>
					</div>

					<div className="sidebar-lessons-list">
						<h4>📚 Lessons ({filteredLessons.length})</h4>
						<AnimatePresence mode="popLayout">
							{filteredLessons.length === 0 ? (
								<p className="empty-lessons-msg">No lectures match your filters.</p>
							) : (
								filteredLessons.map((les) => (
									<motion.button
										key={les.id}
										initial={{ opacity: 0, x: -10 }}
										animate={{ opacity: 1, x: 0 }}
										exit={{ opacity: 0, x: -10 }}
										className={`sidebar-lesson-item ${selectedVideo?.id === les.id ? 'selected' : ''}`}
										onClick={() => setSelectedVideo(les)}
									>
										<div className="lesson-item-icon">
											<Play size={14} fill={selectedVideo?.id === les.id ? 'var(--accent)' : 'none'} />
										</div>
										<div className="lesson-item-details">
											<span className="lesson-title">{les.title}</span>
											<div className="lesson-sub-meta">
												<span className="lesson-subj">{les.subject}</span>
												<span className="lesson-dur">⏱️ {les.duration}</span>
											</div>
										</div>
									</motion.button>
								))
							)}
						</AnimatePresence>
					</div>
				</div>

				{/* Main Video Player */}
				<div className="video-main-display">
					<VideoPlayer video={selectedVideo} />
				</div>
			</div>
		</div>
	);
}
