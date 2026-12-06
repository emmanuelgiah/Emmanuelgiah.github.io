// Frost & Forest - ambient effects shared by every page
// Light motes drifting through the canopy, cursor parallax on the
// backdrop, and a specular glint that slides across frosted glass.
(function () {
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const root = document.documentElement;

	function spawnMotes() {
		const count = window.innerWidth < 640 ? 12 : 24;
		const layer = document.createElement('div');
		layer.className = 'motes';
		layer.setAttribute('aria-hidden', 'true');

		for (let i = 0; i < count; i++) {
			const mote = document.createElement('span');
			const size = 2 + Math.random() * 5;
			mote.style.cssText = [
				`--x:${Math.random() * 100}%`,
				`--y:${30 + Math.random() * 70}%`,
				`--s:${size}px`,
				`--d:${14 + Math.random() * 18}s`,
				`--delay:${-Math.random() * 20}s`,
				`--dx:${(Math.random() - 0.5) * 160}px`,
				`--dy:${-40 - Math.random() * 140}px`
			].join(';');
			layer.appendChild(mote);
		}

		document.body.prepend(layer);
	}

	function trackCursor() {
		let frame = null;

		window.addEventListener('pointermove', (e) => {
			if (frame) return;
			frame = requestAnimationFrame(() => {
				frame = null;

				// Backdrop parallax: -1..1 from screen center
				root.style.setProperty('--px', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
				root.style.setProperty('--py', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));

				// Glint position relative to each frosted pane
				document.querySelectorAll('.frost, .modal-content, .game-message').forEach((pane) => {
					const rect = pane.getBoundingClientRect();
					pane.style.setProperty('--gx', `${e.clientX - rect.left}px`);
					pane.style.setProperty('--gy', `${e.clientY - rect.top}px`);
				});
			});
		}, { passive: true });
	}

	function init() {
		if (reduceMotion) return;
		spawnMotes();
		trackCursor();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
