import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
import { getUser } from '../services/authService';

const GamificationContext = createContext();

const defaultState = {
	xp: 2450,
	coins: 380,
	streak: 7,
	achievements: [],
	badges: [],
	leaderboard: []
};

export function GamificationProvider({ children }) {
	const [state, setState] = useState(defaultState);
	const user = getUser();

	useEffect(() => {
		const load = async () => {
			try {
				const [summaryRes, badgesRes, leaderboardRes] = await Promise.all([
					api.get('/analytics/summary'),
					api.get('/game/badges'),
					api.get('/game/leaderboard')
				]);
				setState((prev) => ({
					...prev,
					xp: summaryRes.data.xpPoints || prev.xp,
					coins: summaryRes.data.coins || prev.coins,
					streak: summaryRes.data.studyStreak || prev.streak,
					badges: badgesRes.data || [],
					leaderboard: leaderboardRes.data || []
				}));
			} catch {
				/* use defaults */
			}
		};
		load();
	}, [user?.id]);

	const addXp = (amount) => setState((s) => ({ ...s, xp: s.xp + amount }));
	const addCoins = (amount) => setState((s) => ({ ...s, coins: s.coins + amount }));

	return (
		<GamificationContext.Provider value={{ ...state, addXp, addCoins, setState }}>
			{children}
		</GamificationContext.Provider>
	);
}

export const useGamification = () => useContext(GamificationContext);
