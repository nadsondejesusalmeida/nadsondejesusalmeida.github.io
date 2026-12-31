import { applyTheme } from '../ui/applyTheme.js';
import { showToast } from '../ui/showToast.js';
import { createSvgIcon } from '../utils/createSvgIcon.js';
import { getSystemTheme } from '../utils/getSystemTheme.js';

const STORAGE_KEY = 'themeSystem';
const DEFAULT_THEME = 'light';

const LIGHT_ICON_ID = 'sunny-icon-filled';
const DARK_ICON_ID = 'bedtime-icon-filled'

const LIGHT_ICON = createSvgIcon(LIGHT_ICON_ID, { className: 'icon filled sunny' });
const DARK_ICON = createSvgIcon(DARK_ICON_ID, { className: 'icon filled bedtime' });

const getThemeButton = () => {
	const BUTTON_ID = 'theme-color-button';
	let button = document.getElementById(BUTTON_ID);

	if (!button) {
		button = document.createElement('button');
		button.type = 'button';
		button.id = BUTTON_ID;
		button.classList.add('default');
		document.appendChild(button);
	}

	button.setAttribute('aria-label', 'Trocar o tema');

	return button;
};

const getStoredTheme = () => localStorage.getItem(STORAGE_KEY);

export const initTheme = () => {
	const themeButton = getThemeButton();
	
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
	
	// Mudança do sistema operacional
	window
		.matchMedia(`(prefers-color-scheme: ${DEFAULT_THEME})`)
		.addEventListener('change', () => {
			const newSystemTheme = getSystemTheme();
	
			if (getStoredTheme() === newSystemTheme) {
				localStorage.removeItem(STORAGE_KEY);
			}
	
			if (!getStoredTheme()) {
				updateUI(newSystemTheme);
			}
		});
}

export const setupTheme = () => {
	if (!window.__theme) {
		showToast(`Ocorreu algum erro ao inicializar o tema!`, 'error').
		console.error(`O inicializador do tema não foi aplicado!`);
		return;
	}

	const themeButton = getThemeButton();
	const updateUI = theme => applyTheme(theme, themeButton, LIGHT_ICON, DARK_ICON);

	updateUI(window.__theme.get());

	// Clique no botão
	if (themeButton) {
		themeButton.addEventListener('click', () => {
			const newTheme = window.__theme.get() === DEFAULT_THEME ? 'dark' : 'light';

			if (newTheme === getSystemTheme()) {
				localStorage.removeItem(STORAGE_KEY);
			} else {
				localStorage.setItem(STORAGE_KEY, newTheme);
			}

			updateUI(newTheme);
		});
	}

	window
		.matchMedia(`(prefers-color-scheme: ${DEFAULT_THEME}`)
		.addEventListener('change', () => {
			const newSystemTheme = getSystemTheme();

			if (getStoredTheme() === newSystemTheme) {
				localStorage.removeItem(STORAGE_KEY);
			}

			if (!getStoredTheme()) {
				updateUI(newSystemTheme);
			}
		});
}
