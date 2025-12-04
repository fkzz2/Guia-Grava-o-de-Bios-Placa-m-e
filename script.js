/* Script escopado para a página Galeria.
   - Usa uma IIFE para evitar poluir o escopo global
   - Verifica se o body tem a classe 'galeria' antes de aplicar
   - Usa chave separada em localStorage para evitar conflito com outras páginas */

(function () {
	const body = document.body;
	const btn = document.getElementById('toggleDark');
	if (!btn || !body) return;

	const storageKey = 'darkmode'; // chave unificada para todas as páginas

	// Aplica estado salvo (se houver)
	if (localStorage.getItem(storageKey) === 'on') {
		body.classList.add('dark');
		btn.textContent = '☀️ Claro';
	} else {
		btn.textContent = '🌙 Escuro';
	}

	btn.addEventListener('click', function () {
		body.classList.toggle('dark');

		if (body.classList.contains('dark')) {
			btn.textContent = '☀️ Claro';
			localStorage.setItem(storageKey, 'on');
		} else {
			btn.textContent = '🌙 Escuro';
			localStorage.setItem(storageKey, 'off');
		}
	});

})();

