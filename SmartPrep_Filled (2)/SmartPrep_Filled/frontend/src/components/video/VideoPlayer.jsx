import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Download, FileText, Play, AlertCircle } from 'lucide-react';
import AnimatedButton from '../ui/AnimatedButton';

export default function VideoPlayer({ video }) {
	const [iframeLoading, setIframeLoading] = useState(true);
	const [videoError, setVideoError] = useState(false);
	const [retryKey, setRetryKey] = useState(0);

	// Reset loading/error state when video changes
	useEffect(() => {
		setIframeLoading(true);
		setVideoError(false);
	}, [video?.id, retryKey]);

	if (!video) {
		return (
			<div className="video-unavailable glass">
				<AlertCircle size={40} className="error-card-icon" />
				<h3>No Video Selected</h3>
				<p>Please choose an educational lesson from the list to start learning.</p>
			</div>
		);
	}

	const handleRetry = () => {
		setRetryKey((k) => k + 1);
	};

	return (
		<div className="video-player-component">
			<motion.div
				className="video-container glass"
				initial={{ opacity: 0, scale: 0.98 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.3 }}
			>
				<div className="video-header">
					<div className="video-tags">
						<span className="task-tag" style={{ background: 'var(--accent)' }}>{video.category}</span>
						<span className="priority priority-medium" style={{ marginLeft: 8 }}>{video.subject}</span>
						<span className="circular-text" style={{ marginLeft: 12 }}>⏱️ {video.duration}</span>
					</div>
					<h2>{video.title}</h2>
				</div>

				{videoError ? (
					<div className="video-unavailable">
						<AlertCircle size={48} className="error-card-icon" style={{ marginBottom: 12 }} />
						<h3>Unable to Load Video</h3>
						<p>This video could not be played. Check your internet connection or try again.</p>
						<div className="video-fallback-actions">
							<AnimatedButton icon={RefreshCw} onClick={handleRetry}>Retry loading</AnimatedButton>
						</div>
					</div>
				) : (
					<div className="video-iframe-wrapper">
						{iframeLoading && (
							<div className="video-iframe-loader">
								<div className="loader-ring" />
								<span>Buffering video...</span>
							</div>
						)}
						<iframe
							key={`${video.id}-${retryKey}`}
							src={video.url}
							title={video.title}
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
							allowFullScreen
							onLoad={() => setIframeLoading(false)}
							onError={() => setVideoError(true)}
						/>
					</div>
				)}

				<div className="video-resources">
					<motion.a
						href={video.notesUrl || '#'}
						className="resource-btn glass"
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.98 }}
						onClick={(e) => {
							if (!video.notesUrl || video.notesUrl === '#') {
								e.preventDefault();
								alert('Notes are downloading... (Mock file created successfully)');
							}
						}}
					>
						<Download size={16} /> Download Study PDF Notes
					</motion.a>
					<motion.button
						className="resource-btn glass"
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.98 }}
						onClick={() => document.getElementById('transcript-panel')?.scrollIntoView({ behavior: 'smooth' })}
					>
						<FileText size={16} /> Read Lesson Transcript
					</motion.button>
					<AnimatedButton icon={RefreshCw} variant="secondary" onClick={handleRetry} disabled={iframeLoading}>
						Refresh Video
					</AnimatedButton>
				</div>
			</motion.div>

			<motion.div
				id="transcript-panel"
				className="transcript-panel glass"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.2 }}
			>
				<h3>📝 Lesson Transcript & Key Points</h3>
				<p style={{ lineHeight: '1.7', color: 'var(--text-secondary)' }}>
					{video.transcript || 'Transcript will appear here when available.'}
				</p>
			</motion.div>
		</div>
	);
}
