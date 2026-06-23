import { Navigate } from 'react-router-dom';
import { getUser } from '../../services/authService';

export default function ProtectedRoute({ children }) {
	const user = getUser();

	if (!user) {
		// User is not authenticated, redirect to login
		return <Navigate to="/login" replace />;
	}

	return children;
}
