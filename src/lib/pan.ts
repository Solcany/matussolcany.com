const dialog = document.querySelector<HTMLDialogElement>('dialog[data-lightbox]');
const figure = dialog?.querySelector('figure');
const image = figure?.querySelector('img');
const caption = figure?.querySelector('figcaption');
const frame = image?.parentElement;

type Point = { x: number; y: number };

if (dialog && figure && image && caption && frame) {
	const pointers = new Map<number, Point>();
	let panning = false;
	let natural = { width: 0, height: 0 };
	let view = { x: 0, y: 0, scale: 1 };
	let fit = 1;
	let moved = 0;
	let area = { width: 0, height: 0 };

	const desktop = matchMedia(`(min-width: ${getComputedStyle(document.documentElement).getPropertyValue('--breakpoint-lg')})`);

	const maxScale = () => Math.max(fit * 2, 1.5);

	const clamp = () => {
		const width = natural.width * view.scale;
		const height = natural.height * view.scale;
		view.x = width <= area.width ? (area.width - width) / 2 : Math.min(0, Math.max(area.width - width, view.x));
		view.y = height <= area.height ? (area.height - height) / 2 : Math.min(0, Math.max(area.height - height, view.y));
	};

	const apply = () => {
		clamp();
		image.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.scale})`;
	};

	const zoom = (factor: number, center: Point) => {
		const scale = Math.min(maxScale(), Math.max(fit, view.scale * factor));
		const ratio = scale / view.scale;
		view.x = center.x - (center.x - view.x) * ratio;
		view.y = center.y - (center.y - view.y) * ratio;
		view.scale = scale;
		apply();
	};

	const measure = () => {
		area = { width: frame.clientWidth, height: frame.clientHeight };
		fit = (desktop.matches ? Math.min : Math.max)(area.width / natural.width, area.height / natural.height);
	};

	const local = (event: PointerEvent | WheelEvent) => {
		const bounds = frame.getBoundingClientRect();
		return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
	};

	const midpoint = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
	const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

	document.addEventListener('click', (event) => {
		if (!(event.target instanceof Element)) return;

		const source = event.target.closest<HTMLImageElement>('img[data-lightbox="pan"]');
		const width = Number(source?.getAttribute('width'));
		const height = Number(source?.getAttribute('height'));
		if (!source || !width || !height) return;

		panning = true;
		dialog.dataset.pan = '';
		natural = { width, height };
		image.src = source.src;
		image.alt = source.alt;
		caption.textContent = '';
		figure.style.removeProperty('width');
		image.style.width = `${width}px`;
		image.style.height = `${height}px`;
		dialog.showModal();
		dialog.focus();
		measure();
		view = { x: 0, y: 0, scale: fit };
		apply();
	});

	figure.addEventListener('dragstart', (event) => {
		if (panning) event.preventDefault();
	});

	figure.addEventListener('pointerdown', (event) => {
		if (!panning || (event.pointerType === 'mouse' && event.button !== 0)) return;
		figure.setPointerCapture(event.pointerId);
		pointers.set(event.pointerId, local(event));
		moved = pointers.size === 1 ? 0 : Infinity;
	});

	figure.addEventListener('pointermove', (event) => {
		const last = pointers.get(event.pointerId);
		if (!panning || !last) return;

		const before = [...pointers.values()];
		pointers.set(event.pointerId, local(event));
		const after = [...pointers.values()];

		if (after.length === 1) {
			const point = local(event);
			const dx = point.x - last.x;
			const dy = point.y - last.y;
			moved += Math.abs(dx) + Math.abs(dy);
			view.x += dx;
			view.y += dy;
			apply();
			return;
		}

		const [a, b] = before;
		const [c, d] = after;
		const start = distance(a, b);
		const center = midpoint(c, d);
		const shift = midpoint(a, b);
		view.x += center.x - shift.x;
		view.y += center.y - shift.y;
		zoom(start ? distance(c, d) / start : 1, center);
	});

	figure.addEventListener('pointerup', (event) => {
		const tapped = panning && pointers.size === 1 && pointers.has(event.pointerId) && moved < 8;
		pointers.delete(event.pointerId);
		if (tapped) dialog.close();
	});

	figure.addEventListener('pointercancel', (event) => pointers.delete(event.pointerId));

	figure.addEventListener(
		'wheel',
		(event) => {
			if (!panning) return;
			event.preventDefault();
			const delta = event.deltaY * (event.deltaMode === 1 ? 16 : 1);
			zoom(Math.exp(-delta * (event.ctrlKey ? 0.01 : 0.002)), local(event));
		},
		{ passive: false }
	);

	addEventListener('resize', () => {
		if (!panning) return;
		measure();
		view.scale = Math.min(maxScale(), Math.max(fit, view.scale));
		apply();
	});

	dialog.addEventListener('close', () => {
		if (!panning) return;
		panning = false;
		delete dialog.dataset.pan;
		pointers.clear();
		image.style.removeProperty('width');
		image.style.removeProperty('height');
		image.style.removeProperty('transform');
	});
}
