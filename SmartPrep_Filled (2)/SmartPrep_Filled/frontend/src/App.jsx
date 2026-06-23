import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import PageLoader from './components/layout/PageLoader';
import Home from './pages/Home';
import ProtectedRoute from './components/auth/ProtectedRoute';

const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const StudyPlanner = lazy(() => import('./pages/StudyPlanner'));
const Quiz = lazy(() => import('./pages/Quiz'));
const Profile = lazy(() => import('./pages/Profile'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Games = lazy(() => import('./pages/Games'));
const AIHub = lazy(() => import('./pages/AIHub'));
const VideoLesson = lazy(() => import('./pages/VideoLesson'));

function LazyPage({ children }) {
	return (
		<Suspense fallback={<PageLoader />}>
			{children}
		</Suspense>
	);
}

export default function App() {
	return (
		<Layout>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/login" element={<LazyPage><Login /></LazyPage>} />
				<Route path="/register" element={<LazyPage><Register /></LazyPage>} />
				<Route path="/dashboard" element={<ProtectedRoute><LazyPage><Dashboard /></LazyPage></ProtectedRoute>} />
				<Route path="/study-planner" element={<ProtectedRoute><LazyPage><StudyPlanner /></LazyPage></ProtectedRoute>} />
				<Route path="/video-lesson" element={<ProtectedRoute><LazyPage><VideoLesson /></LazyPage></ProtectedRoute>} />
				<Route path="/quiz" element={<ProtectedRoute><LazyPage><Quiz /></LazyPage></ProtectedRoute>} />
				<Route path="/profile" element={<ProtectedRoute><LazyPage><Profile /></LazyPage></ProtectedRoute>} />
				<Route path="/analytics" element={<ProtectedRoute><LazyPage><Analytics /></LazyPage></ProtectedRoute>} />
				<Route path="/games" element={<ProtectedRoute><LazyPage><Games /></LazyPage></ProtectedRoute>} />
				<Route path="/ai-hub" element={<ProtectedRoute><LazyPage><AIHub /></LazyPage></ProtectedRoute>} />
			</Routes>
		</Layout>
	);
}
