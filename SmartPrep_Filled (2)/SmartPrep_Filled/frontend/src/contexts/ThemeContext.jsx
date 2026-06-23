import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
	const [theme, setTheme] = useState(() => localStorage.getItem('smartprep_theme') || 'dark');

	useEffect(() => {
		const root = document.documentElement;
		root.classList.remove('theme-light', 'theme-dark');

		if (theme === 'system') {
			const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
			root.classList.add(prefersDark ? 'theme-dark' : 'theme-light');
		} else {
			root.classList.add(`theme-${theme}`);
		}

		localStorage.setItem('smartprep_theme', theme);
	}, [theme]);

	return (
		<ThemeContext.Provider value={{ theme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export const useTheme = () => useContext(ThemeContext);
