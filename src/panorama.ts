export function setupPanorama(gestureArea: HTMLElement) {
  const scene = document.getElementById('winter-scene')!;
  const panorama = document.getElementById('winter-panorama')!;
  const controls = document.getElementById('pan-controls')!;
  const slider = document.querySelector<HTMLInputElement>('#pan-position')!;
  const mobile = window.matchMedia('(max-width: 47.99rem)');
  let position = slider.valueAsNumber / 100;
  let travel = 0;
  let drag: { id: number; x: number; y: number; start: number; active: boolean } | undefined;

  function pan(next: number) {
    position = Math.max(0, Math.min(1, next));
    slider.value = String(Math.round(position * 100));
    panorama.style.setProperty('--panorama-x', `${-Math.round(position * travel)}px`);
  }

  function measure() {
    if (!mobile.matches) return;
    const { clientWidth, clientHeight } = scene;
    // Match the artwork's aspect ratio in portrait and leave some travel in landscape.
    const panoramaWidth = Math.ceil(Math.max(clientHeight * (384 / 240), clientWidth * 1.35));
    travel = panoramaWidth - clientWidth;
    panorama.style.setProperty('--panorama-width', `${panoramaWidth}px`);
    pan(position);
  }

  function syncLayout() {
    drag = undefined;
    document.body.classList.toggle('can-pan', mobile.matches);
    controls.hidden = !mobile.matches;
    measure();
  }

  if (typeof ResizeObserver === 'function') new ResizeObserver(measure).observe(scene);
  else window.addEventListener('resize', measure);
  if (typeof mobile.addEventListener === 'function') mobile.addEventListener('change', syncLayout);
  else mobile.addListener(syncLayout);
  syncLayout();

  slider.addEventListener('input', () => pan(slider.valueAsNumber / 100));

  gestureArea.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary) { drag = undefined; return; }
    if (!mobile.matches || event.pointerType !== 'touch' || !travel) return;
    if (event.target instanceof Element && event.target.closest('button, input, a')) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, start: position, active: false };
  });

  gestureArea.addEventListener('pointermove', (event) => {
    if (event.pointerId !== drag?.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.active) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 9) return;
      if (Math.abs(dy) >= Math.abs(dx)) { drag = undefined; return; }
      drag.active = true;
      gestureArea.setPointerCapture(event.pointerId);
    }
    pan(drag.start - dx / travel);
  });

  function endDrag(event: PointerEvent) {
    if (event.pointerId === drag?.id) drag = undefined;
  }
  gestureArea.addEventListener('pointerup', endDrag);
  gestureArea.addEventListener('pointercancel', endDrag);
  gestureArea.addEventListener('lostpointercapture', (event) => {
    if (event.target === gestureArea) endDrag(event);
  });
}
