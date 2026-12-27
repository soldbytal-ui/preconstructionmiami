/**
 * Tells a map when there is somebody to move for: it is on screen, the tab is open, and the visitor did something
 * in the last minute. Maps that animate on their own draw every frame, so they stop when this turns false.
 */
export function whenWatched(el: HTMLElement, set: (watched: boolean) => void, restAfter = 60000) {
  let seen = true, awake = true, told: boolean | null = null, timer = 0;
  const tell = () => { const now = seen && awake && !document.hidden; if (now !== told) { told = now; set(now); } };
  const act = () => { clearTimeout(timer); timer = window.setTimeout(() => { awake = false; tell(); }, restAfter); if (!awake) { awake = true; tell(); } };
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; tell(); }) : null;
  io?.observe(el);
  const on = ['pointermove', 'pointerdown', 'wheel', 'touchstart', 'keydown', 'scroll'];
  on.forEach((n) => window.addEventListener(n, act, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', tell);
  act(); tell();
  return () => { clearTimeout(timer); io?.disconnect(); on.forEach((n) => window.removeEventListener(n, act, { capture: true })); document.removeEventListener('visibilitychange', tell); };
}
