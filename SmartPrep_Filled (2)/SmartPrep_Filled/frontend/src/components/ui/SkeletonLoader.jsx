export function SkeletonCard() {
	return (
		<div className="skeleton-card" aria-hidden="true">
			<div className="skeleton skeleton-title" />
			<div className="skeleton skeleton-text" />
			<div className="skeleton skeleton-text short" />
		</div>
	);
}

export function SkeletonGrid({ count = 6 }) {
	return (
		<div className="stats-grid">
			{Array.from({ length: count }).map((_, i) => (
				<SkeletonCard key={i} />
			))}
		</div>
	);
}
