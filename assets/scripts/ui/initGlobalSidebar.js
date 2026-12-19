import { createSvgIcon, loadPartial } from '/assets/scripts/index.js';

const getGlobalSidebarOpenButton = () => {
	const OPEN_BUTTON_ID = 'global-sidebar-open-button';
	let button = document.getElementById(OPEN_BUTTON_ID);

	if (!button) {
		button = document.createElement('button');
		button.type = 'button';
		button.id = OPEN_BUTTON_ID;
		button.classList.add('default');
		button.setAttribute('arial-label', 'Abrir menu lateral global');
		document.body.appendChild(button);
	}

	return button;
}

const setupGlobalSidebar = () => {
	const MENU_ICON = createSvgIcon('menu-icon-outline');
	
	const openButton = getGlobalSidebarOpenButton();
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
