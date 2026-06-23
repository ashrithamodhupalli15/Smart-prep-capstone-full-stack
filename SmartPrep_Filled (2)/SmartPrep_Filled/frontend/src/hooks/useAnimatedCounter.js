import { useEffect, useState } from 'react';

export default function useAnimatedCounter(target, duration = 1200) {
	const [count, setCount] = useState(0);

	useEffect(() => {
		let start = 0;
		const end = Number(target) || 0;
		if (end === 0) {
			setCount(0);
			return;
		}
		const stepTime = Math.max(16, duration / end);
		const timer = setInterval(() => {
			start += Math.ceil(end / (duration / stepTime));
			if (start >= end) {
				setCount(end);
				clearInterval(timer);
			} else {
				setCount(start);
			}
		}, stepTime);
		return () => clearInterval(timer);
	}, [target, duration]);

	return count;
}
