/**
 * Carrega um elemento HTML.
 *
 * @param {String} path - Caminho do arquivo.
 * @param {Object} options - Opções extras para definir, como o container, posição (position) e a função que deve ser executado (whenLoading).
 * @returns {HTMLElement} O elemento HTML.
 */

export const loadPartial = async (path, options = {}) => {
	if (!path) console.error('[loadPartial] Caminho não informado!');
	
	const {
		container = document.body,
		position = 'beforeend',
		whenLoading = null
	} = options;

	const CACHE_KEY = `partialPath:${path}`;
	let html = sessionStorage.getItem(CACHE_KEY);

	if (!html) {
		try {
			const respost = await fetch(path);
	
			if (!respost.ok) {
				const error = new Error(`[loadPartial] Erro ao carregar "${path}": ${respost.status} `);
				error.code = 'NOT_FOUND';
				throw error;
			}
	
			html = await respost.text();
	
			sessionStorage.setItem(CACHE_KEY, html);
		} catch (error) {
			console.error(error);
		}
	}
	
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
}
