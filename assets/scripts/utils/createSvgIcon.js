/**
 * Retorna em HTML o ícone correspondente ao caminho em formato SVG.
 *
 * @param {String} id - ID do ícone.
 * @param {Object} options - Opções extras para definir o nome da classe (className) e o caminho do arquivo sprite (path).
 * @returns {String} A tag svg junto com use.
 */

export const createSvgIcon = (id, options = {}) => {
	const {
		className = 'icon',
		path = '/assets/icons/sprite.svg'
	} = options;
	
	if (!id) {
		console.error(`[createSvgIcon] Sem ID definido!`);
		return;
	}
	
	return `<svg class="${className}"><use href="${path}#${id}" /></svg>`;
}
