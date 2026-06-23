export default function QuizCard({ question }) {
	return (
		<div className="card" style={{ padding: '20px' }}>
			<h4>{question.question}</h4>
			<ul style={{ paddingLeft: '18px' }}>
				{question.options.map((option) => (
					<li key={option}>{option}</li>
				))}
			</ul>
		</div>
	);
}
