export default function Stats({ stats = [] }) {
	return (
		<div className="grid grid-2">
			{stats.map((stat) => (
				<div key={stat.label} className="card">
					<p style={{ margin: '0 0 8px 0', color: '#c7c7ff' }}>{stat.label}</p>
					<h3 style={{ margin: 0 }}>{stat.value}</h3>
				</div>
			))}
		</div>
	);
}
