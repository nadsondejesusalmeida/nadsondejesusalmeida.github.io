import { createSvgIcon, loadPartial } from '/assets/scripts/index.js';

const setupGlobalSidebar = () => {
	const MENU_ICON = createSvgIcon('menu-icon-outline');
	
	const openButton = document.getElementById('global-sidebar-open-button');
	const closeButton = document.getElementById('global-sidebar-close-button');
	const sidebar = document.getElementById('global-sidebar');
	const overlay = document.getElementById('global-sidebar-overlay');

	if (!sidebar) return;

	const openSidebar = () => sidebar.classList.add('open');
	const closeSidebar = () => sidebar.classList.remove('open');

	if (openButton) {
		if (openButton.textContent.trim().length === 0) {
			openButton.innerHTML = MENU_ICON;
		}
		openButton.addEventListener('click', openSidebar);
	}

	closeButton?.addEventListener('click', closeSidebar);
	overlay?.addEventListener('click', closeSidebar);
}

export const initGlobalSidebar = async () => {
	await loadPartial('/partials/global-sidebar.html', {
		position: 'afterbegin',
		whenLoading: setupGlobalSidebar
	});
}
