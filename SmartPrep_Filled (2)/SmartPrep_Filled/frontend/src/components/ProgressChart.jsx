export default function ProgressChart({ values = [] }) {
	return (
		<div className="card" style={{ padding: '20px' }}>
			<h3>Weekly Progress</h3>
			<div style={{ display: 'grid', gap: '10px', marginTop: '16px' }}>
				{values.map((value, index) => (
					<div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
						<span style={{ minWidth: '40px' }}>Day {index + 1}</span>
						<div style={{ background: '#1f1a36', flex: 1, borderRadius: '999px' }}>
							<div style={{ width: `${value}%`, background: '#8b5cf6', height: '12px', borderRadius: '999px' }} />
						</div>
						<span>{value}%</span>
					</div>
				))}
			</div>
		</div>
	);
}
