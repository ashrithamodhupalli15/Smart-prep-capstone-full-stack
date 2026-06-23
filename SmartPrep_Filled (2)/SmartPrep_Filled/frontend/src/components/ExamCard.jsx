export default function ExamCard({ exam }) {
	return (
		<div className="card" style={{ padding: '20px' }}>
			<h3>{exam.name}</h3>
			<p>{exam.category}</p>
			<p>Difficulty: {exam.difficulty}</p>
		</div>
	);
}
