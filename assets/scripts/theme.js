import { applyTheme } from './ui/applyTheme.js';
import { createSvgIcon } from './utils/createSvgIcon.js';

const STORAGE_KEY = 'themeSystem';
const DEFAULT_THEME = 'light';

const LIGHT_ICON = createSvgIcon('sunny-icon-filled', {
	className: 'icon filled sunny'
});

const DARK_ICON = createSvgIcon('bedtime-icon-filled', {
	className: 'icon filled bedtime'
});

const getSystemTheme = () => {
	return window.matchMedia &&
		window.matchMedia('(prefers-color-scheme: dark)').matches
		? 'dark'
		: 'light';
};

const getThemeButton = () => {
	const BUTTON_ID = 'theme-color-button';
	let button = document.getElementById(BUTTON_ID);

	if (!button) {
		button = document.createElement('button');
		button.type = 'button';
		button.id = BUTTON_ID;
		button.classList.add('default');
		button.setAttribute('aria-label', 'Trocar a cor do tema');
		document.appendChild(button);
	}

	return button;
}

const getStoredTheme = () => localStorage.getItem(STORAGE_KEY);

const themeButton = getThemeButton();

// Helper para não repetir os parâmetros toda vez
const updateUI = theme => applyTheme(theme, themeButton, LIGHT_ICON, DARK_ICON);

const currentTheme = getStoredTheme() || getSystemTheme();
updateUI(currentTheme);

// Clique no botão
if (themeButton) {
	themeButton.addEventListener('click', () => {
		const oldTheme = getStoredTheme() || getSystemTheme();
		const newTheme = oldTheme === DEFAULT_THEME ? 'dark' : 'light';

		if (newTheme === getSystemTheme()) {
			localStorage.removeItem(STORAGE_KEY);
		} else {
			localStorage.setItem(STORAGE_KEY, newTheme);
		}

		updateUI(newTheme);
	});
}

// Mudança no sistema operacional
window
	.matchMedia('(prefers-color-scheme: dark)')
	.addEventListener('change', () => {
		const newSystemTheme = getSystemTheme();

		if (getStoredTheme() === newSystemTheme) {
			localStorage.removeItem(DEFAULT_THEME);
		}

		if (!getStoredTheme()) {
			updateUI(newSystemTheme);
		}
	});
