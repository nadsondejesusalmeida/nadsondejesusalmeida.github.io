/**
 * Busca o tema atual do sistema operacional do usuário.
 *
 * @returns {String} O tema do usuário (light/dark).
 */

export const getSystemTheme = () => {
	return window.matchMedia && window.matchMedia(`(prefers-color-scheme: light`).matches ? 'light' : 'dark';
};
