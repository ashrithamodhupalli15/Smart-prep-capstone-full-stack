USE smartprep;

INSERT IGNORE INTO users (name, email, password, role) VALUES
('Test Student', 'student@example.com', '$2a$10$7sTkI7vLx7Z7v0YQYQjGcuA89ZlG2rGFvhGQFQjQxGz4Vq3l5oKNa', 'student');

INSERT IGNORE INTO exams (name, category, difficulty, eligibility, age_limit, attempts, salary, selection_process) VALUES
('UPSC', 'Civil Services', 'Hard', 'Graduation', '21-32', 'Multiple', 'Government Scale', 'Prelims, Mains, Interview'),
('SSC', 'Staff Selection', 'Medium', '12th Pass', '18-32', 'Multiple', 'Pay Level 5-7', 'Tier 1, Tier 2, Interview'),
('Banking', 'Bank PO', 'Medium', 'Graduation', '21-30', 'Multiple', 'Pay Scale 7', 'Prelims, Mains, Interview');

INSERT IGNORE INTO announcements (title, message) VALUES
('New Study Materials Available', 'Download the latest UPSC and Banking notes from your dashboard.'),
('Live Test Schedule', 'Weekly mock tests will be available every Saturday at 10 AM.');

INSERT IGNORE INTO leaderboard (user_id, total_score, rank_weekly, rank_monthly) VALUES
(1, 410, 4, 2);
