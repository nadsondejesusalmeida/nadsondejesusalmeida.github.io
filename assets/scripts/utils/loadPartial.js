/**
 * Carrega um elemento HTML.
 *
 * @param {String} path - Caminho do arquivo.
 * @param {Object} options - Opções extras para definir, como o container, posição (position) e a função que deve ser executado (whenLoading).
 * @returns {HTMLElement} O elemento HTML.
 */

export const loadPartial = async (path, options = {}) => {
	const {
		container = document.body,
		position = 'beforeend',
		whenLoading = null
	} = options;

	try {
		const respost = await fetch(path);

		if (!respost.ok) {
			throw new Error(`[loadPartial] Erro ao carregar "${path}": ${respost.status} `);
		}

		const html = await respost.text();

		const targetElement =
			typeof container === 'string'
			? document.querySelector(container)
			: container;

		if (!targetElement) {
			console.warn(`[loadPartial] Container não encontrado para "${path}".`);
			return;
		}

		targetElement.insertAdjacentHTML(position, html);

		console.log(`[loadPartial] Um elemento parcial foi carregado!`);

		if (typeof whenLoading === 'function') {
			whenLoading(targetElement);
			console.log(`[loadPartial] Carregado a função de um elemento parcial!`);
		}
	} catch (error) {
		console.error(error);
	}
}
