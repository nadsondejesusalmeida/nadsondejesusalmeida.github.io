document.addEventListener('DOMContentLoaded', async () => {
	try {
		const respost = await fetch('/partials/global-sidebar.html');

		if (!respost.ok) throw new Error('Não foi possível carregar a barra lateral global.');

		const htmlMenu = await respost.text();
		const htmlContainer = document.createElement('div');
		htmlContainer.innerHTML = htmlMenu;
		document.body.insertAdjacentHTML('afterbegin', htmlContainer.innerHTML);

		const globalSidebarOpenButton = document.getElementById('global-sidebar-open-button');
		const globalSidebarCloseButton = document.getElementById('global-sidebar-close-button');
		const globalSidebar = document.getElementById('global-sidebar');
		const globalSidebarOverlay = document.getElementById('global-sidebar-overlay');

		function openGlobalSidebar() {
			globalSidebar.classList.add('open');
		}

		function closeGlobalSidebar() {
			globalSidebar.classList.remove('open');
		}

		if (globalSidebarOpenButton) {
			if (globalSidebarOpenButton.textContent.length == 0)  {
				globalSidebarOpenButton.innerHTML = `<svg class="icon">
					<use href="/assets/icons/sprite.svg#menu-icon-outline" />
				</svg>`;
			}
			
			globalSidebarOpenButton.addEventListener('click', openGlobalSidebar);
		}

		if (globalSidebarCloseButton) globalSidebarCloseButton.addEventListener('click', closeGlobalSidebar);

		if (globalSidebarOverlay) globalSidebarOverlay.addEventListener('click', closeGlobalSidebar);
	} catch (error) {
		console.error('Erro ao carregar o menu.');
	}
});
