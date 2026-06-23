import { Component } from 'react';
import ErrorCard from '../ui/ErrorCard';

export default class ErrorBoundary extends Component {
	constructor(props) {
		super(props);
		this.state = { hasError: false, error: null };
	}

	static getDerivedStateFromError(error) {
		return { hasError: true, error };
	}

	render() {
		if (this.state.hasError) {
			return (
				<ErrorCard
					title="Oops! Something went wrong"
					message={this.state.error?.message || 'An unexpected error occurred.'}
					onRetry={() => this.setState({ hasError: false, error: null })}
				/>
			);
		}
		return this.props.children;
	}
}
