export default function Features() {
  const features = [
    'Student registration and login with JWT authentication',
    'Exam browsing, practice tests, and instant result feedback',
    'Daily study goals, task tracking, and progress charts',
    'Responsive dark theme UI with modern glass cards',
    'Real-time dashboard with progress analytics',
    'Automated DevOps deployment pipeline'
  ];

  return (
    <section className="card">
      <h2>Platform Features</h2>
      <div className="grid grid-2" style={{ marginTop: 16 }}>
        {features.map((feature, i) => (
          <div key={i} style={{ padding: 12 }}>
            <div style={{ fontSize: '1.2rem', marginBottom: 8 }}>✓</div>
            <p>{feature}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
