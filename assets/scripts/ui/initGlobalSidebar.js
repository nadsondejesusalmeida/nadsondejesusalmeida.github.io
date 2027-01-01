import { createSvgIcon, loadPartial } from '/assets/scripts/index.js';

const SIDEBAR_ID = 'global-sidebar';

const getGlobalSidebarOpenButton = () => {
	const OPEN_BUTTON_ID = 'global-sidebar-open-button';
	let button = document.getElementById(OPEN_BUTTON_ID);

	if (!button) {
		button = document.createElement('button');
		button.type = 'button';
		button.id = OPEN_BUTTON_ID;
		button.classList.add('default');
		document.body.appendChild(button);
	}

	button.setAttribute('aria-expanded', 'false');
	button.setAttribute('aria-controls', SIDEBAR_ID);
	button.setAttribute('arial-label', 'Abrir menu lateral global');
	
	return button;
}

const setupGlobalSidebar = () => {
	const MENU_ICON = createSvgIcon('menu-icon-outline');
	
	const openButton = getGlobalSidebarOpenButton();
	const closeButton = document.getElementById('global-sidebar-close-button');
	const sidebar = document.getElementById(SIDEBAR_ID);
	const overlay = document.getElementById('global-sidebar-overlay');

	const listOfProjects = [
		{
			name: 'Projeto Android',
			path: 'projeto-android'
		},
		{
			name: 'Projeto Cordel',
			path: 'projeto-cordel',
		},
		{
			name: 'Projeto Login',
			path: 'projeto-login'
		},
		{
			name: 'Projeto RGBA',
			path: 'projeto-rgba'
		},
		{
			name: 'Projeto Calendário',
			path: 'projeto-calendario'
		},
		{
			name: 'Projeto Audiobook',
			path: 'projeto-audiobook'
		},
		{
			name: 'Projeto Apple Watch',
			path: 'projeto-apple-watch'
		},
		{
			name: 'Projeto Cardápio Digital',
			path: 'projeto-cardapio-digital'
		},
		{
			name: 'Lista de Tarefas',
			path: 'lista-de-tarefas'
		},
		{
			name: 'Lista de Contatos',
			path: 'lista-de-contatos'
		},
		{
			name: 'Calculadora de Idade',
			path: 'calculadora-de-idade'
		},
		{
			name: 'Cronômetro',
			path: 'cronometro'
		}
	]

	if (!sidebar) return;

	const openSidebar = () => {
		document.body.style.overflow = 'hidden';
		openButton.setAttribute('aria-expanded', 'true');
		sidebar.classList.add('open');
		sidebar.removeAttribute('inert');
	};
	
	const closeSidebar = () => {
		document.body.style.overflow = 'auto';
		openButton.setAttribute('aria-expanded', 'false');
		sidebar.classList.remove('open');
		sidebar.setAttribute('inert', '');
	};

	if (openButton) {
		if (openButton.textContent.trim().length === 0) {
			openButton.innerHTML = MENU_ICON;
		}
		openButton.addEventListener('click', openSidebar);
	}

	closeButton?.addEventListener('click', closeSidebar);
	overlay?.addEventListener('click', closeSidebar);

	listOfProjects.forEach(({ name, path }) => {
		if (location.pathname.includes(path)) {
			path = '#';
		} else {
			path = `/${path}`;
		}
		
		const html = `
		<li class="projects">
			<a href="${path}">${name}</a>
		</li>`;
		document.querySelector('.list-of-projects').innerHTML += html;
	});
}

export const initGlobalSidebar = async () => {
	await loadPartial('/partials/global-sidebar.html', {
		position: 'afterbegin',
		whenLoading: setupGlobalSidebar
	});
}
