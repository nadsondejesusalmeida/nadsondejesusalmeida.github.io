/**
 * Aplica o tema definido no documento HTML.
 *
 * @param {String} theme - Tema claro ou escuro (light/dark).
 * @param {HTMLElement} buttonElement - Botão do tema.
 * @param {String} lightIcon - Ícone do tema claro.
 * @param {String} darkIcon - Ícone do tema escuro.
 */

export const applyTheme = (theme, buttonElement, lightIcon, darkIcon) => {
	document.documentElement.setAttribute('data-theme', theme);

	// Só mexe no botão se ele realmente foi passado para a função
	if (buttonElement) {
		buttonElement.innerHTML = theme === 'light' ? lightIcon : darkIcon;
	}
};
