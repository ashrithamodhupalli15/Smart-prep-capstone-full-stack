import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
	DndContext, closestCenter, KeyboardSensor, PointerSensor,
	useSensor, useSensors
} from '@dnd-kit/core';
import {
	arrayMove, SortableContext, sortableKeyboardCoordinates,
	useSortable, verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import api from '../services/api';
import PageLoader from '../components/layout/PageLoader';
import ErrorCard from '../components/ui/ErrorCard';
import { Timer, Bell, Target, Calendar as CalIcon } from 'lucide-react';

function SortableTask({ task, onComplete }) {
	const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: task.id });
	const style = { transform: CSS.Transform.toString(transform), transition };

	return (
		<motion.div
			ref={setNodeRef}
			style={{ ...style, borderLeftColor: task.color }}
			className={`task-card glass ${task.status}`}
			layout
			whileHover={{ scale: 1.02, x: 4 }}
			{...attributes}
			{...listeners}
		>
			<div className="task-header">
				<span className="task-tag" style={{ background: task.color }}>{task.tag}</span>
				<span className={`priority priority-${task.priority}`}>{task.priority}</span>
			</div>
			<h4>{task.title}</h4>
			<small>Due: {task.dueDate}</small>
			{task.status !== 'completed' && (
				<button className="task-complete-btn" onClick={() => onComplete(task.id)}>
					✓ Complete
				</button>
			)}
			{task.status === 'completed' && <span className="task-done">✅ Done!</span>}
		</motion.div>
	);
}

export default function StudyPlanner() {
	const [data, setData] = useState(null);
	const [tasks, setTasks] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [pomodoroTime, setPomodoroTime] = useState(25 * 60);
	const [pomodoroActive, setPomodoroActive] = useState(false);
	const [selectedDate, setSelectedDate] = useState(new Date().getDate());

	const sensors = useSensors(
		useSensor(PointerSensor),
		useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
	);

	const loadData = () => {
		setLoading(true);
		api.get('/planner/daily')
			.then((r) => { setData(r.data); setTasks(r.data.tasks); })
			.catch(() => setError('Could not load planner'))
			.finally(() => setLoading(false));
	};

	useEffect(() => { loadData(); }, []);

	useEffect(() => {
		if (!pomodoroActive) return;
		const timer = setInterval(() => {
			setPomodoroTime((t) => {
				if (t <= 1) {
					setPomodoroActive(false);
					confetti({ particleCount: 50, spread: 40 });
					return 25 * 60;
				}
				return t - 1;
			});
		}, 1000);
		return () => clearInterval(timer);
	}, [pomodoroActive]);

	const handleDragEnd = (event) => {
		const { active, over } = event;
		if (active.id !== over?.id) {
			setTasks((items) => {
				const oldIndex = items.findIndex((t) => t.id === active.id);
				const newIndex = items.findIndex((t) => t.id === over.id);
				return arrayMove(items, oldIndex, newIndex);
			});
		}
	};

	const completeTask = (id) => {
		setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: 'completed' } : t)));
		confetti({ particleCount: 120, spread: 80, origin: { y: 0.7 } });
	};

	const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
	const completedCount = tasks.filter((t) => t.status === 'completed').length;
	const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

	const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

	if (loading) return <PageLoader message="Loading your planner..." />;
	if (error) return (
		<div><ErrorCard title="Planner unavailable" message={error} onRetry={loadData} /></div>
	);

	return (
		<motion.div className="planner-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

			<h2>📅 Study Planner</h2>

			<div className="planner-progress glass">
				<div className="planner-progress-bar">
					<motion.div
						className="planner-progress-fill"
						initial={{ width: 0 }}
						animate={{ width: `${progress}%` }}
						transition={{ duration: 1 }}
					/>
				</div>
				<span>{completedCount}/{tasks.length} tasks completed ({progress}%)</span>
			</div>

			<div className="planner-grid">
				<div className="calendar-section glass">
					<h3><CalIcon size={20} /> Calendar</h3>
					<div className="calendar-grid">
						{calendarDays.map((day) => (
							<button
								key={day}
								className={`calendar-day ${selectedDate === day ? 'active' : ''} ${day === new Date().getDate() ? 'today' : ''}`}
								onClick={() => setSelectedDate(day)}
							>
								{day}
							</button>
						))}
					</div>
				</div>

				<div className="pomodoro-section glass">
					<h3><Timer size={20} /> Pomodoro Timer</h3>
					<div className="pomodoro-display">{formatTime(pomodoroTime)}</div>
					<div className="pomodoro-controls">
						<button className="btn-primary" onClick={() => setPomodoroActive(!pomodoroActive)}>
							{pomodoroActive ? 'Pause' : 'Start'}
						</button>
						<button className="btn-secondary" onClick={() => { setPomodoroActive(false); setPomodoroTime(25 * 60); }}>
							Reset
						</button>
					</div>
				</div>

				<div className="reminders-section glass">
					<h3><Bell size={20} /> Reminders</h3>
					{data?.reminders?.map((r) => (
						<div key={r.id} className="reminder-item">
							<span>{r.text}</span>
							<small>{r.time}</small>
						</div>
					))}
				</div>

				<div className="goals-section glass">
					<h3><Target size={20} /> Study Goals</h3>
					{data?.studyGoals?.map((g) => (
						<div key={g.id} className="goal-item">
							<span>{g.title}</span>
							<div className="goal-bar">
								<motion.div
									className="goal-fill"
									initial={{ width: 0 }}
									animate={{ width: `${(g.progress / g.target) * 100}%` }}
								/>
							</div>
							<small>{g.progress}/{g.target}</small>
						</div>
					))}
				</div>
			</div>

			<div className="planner-tasks-section">
				<h3>📋 Tasks — Drag to reorder</h3>
				<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
					<SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
						<div className="tasks-list">
							<AnimatePresence>
								{tasks.map((task) => (
									<SortableTask key={task.id} task={task} onComplete={completeTask} />
								))}
							</AnimatePresence>
						</div>
					</SortableContext>
				</DndContext>
			</div>

			<div className="planner-side-grid">
				<div className="exams-section glass">
					<h3>📋 Upcoming Exams</h3>
					{data?.upcomingExams?.map((e) => (
						<div key={e.id} className="exam-item">
							<strong>{e.title}</strong>
							<span>{e.daysLeft} days left</span>
						</div>
					))}
				</div>
				<div className="assignments-section glass">
					<h3>📝 Assignments</h3>
					{data?.assignments?.map((a) => (
						<div key={a.id} className="assignment-item">
							<strong>{a.title}</strong>
							<span>Due: {a.due}</span>
						</div>
					))}
				</div>
			</div>
		</motion.div>
	);
}
