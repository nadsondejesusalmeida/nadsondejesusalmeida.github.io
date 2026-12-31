(function () {
	const STORAGE_KEY = 'themeSystem';
	const DEFAULT_THEME = 'light';

	const root = document.documentElement;

	const getPreferredTheme = () => {
		const saved = localStorage.getItem(STORAGE_KEY);

		if (saved) return saved;
		return window.matchMedia && window.matchMedia(`(prefers-color-scheme: ${DEFAULT_THEME}`).matches ? 'light' : 'dark';
	};

	const getSystemTheme = () => {
		return window.matchMedia && window.matchMedia(`(prefers-color-scheme: ${DEFAULT_THEME}`).matches ? 'light' : 'dark';
	}

	const applyTheme = (theme) => {
		root.dataset.theme = theme;

		if (theme === getSystemTheme()) {
			localStorage.removeItem(STORAGE_KEY);
		} else {
			localStorage.setItem(STORAGE_KEY, theme);
		}
	};

	// Aplica imediatamente antes da página renderizar
	applyTheme(getPreferredTheme());

	// Expõe a lógica para o módulo setupTheme.js reutilizar
	window.__theme = {
		get: () => root.dataset.theme,
		set: applyTheme,
		toggle: () => applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light')
	}
})();
