document.addEventListener('DOMContentLoaded', async () => {
	try {
		const respost = await fetch('/partials/global-footer.html');

		if (!respost.ok) throw new Error('Não foi possível carregar o rodapé global.');

		const htmlGlobalFooter = await respost.text();
		const htmlContainer = document.createElement('div');
		htmlContainer.innerHTML = htmlGlobalFooter;
		document.body.insertAdjacentHTML('beforeend', htmlContainer.innerHTML);
	} catch (error) {
		console.error('Erro ao carregar o rodapé global.');
	}
});
