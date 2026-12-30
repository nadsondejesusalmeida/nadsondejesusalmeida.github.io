import { loadPartial } from '/assets/scripts/index.js';

const setupGlobalFooter = () => {
	const date = new Date();
	const year = date.getFullYear();
	
	const currentYear = document.querySelector('.current-year');
	currentYear.textContent = year;
}

/**
 * Inicializa o rodapé global.
 */

export const initGlobalFooter = async (container = document.body) => {
	await loadPartial('/partials/global-footer.html', {
		container,
		whenLoading: setupGlobalFooter
	});
}
