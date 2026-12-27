const TREE_READY_MS = 150;

export function focusWhenLost(find: () => HTMLElement | null | undefined) {
  const timer = setTimeout(() => {
    const target = find();
    const active = document.activeElement;
    if (!target || (active && active !== document.body)) return;
    if (target.tabIndex < 0) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }, TREE_READY_MS);
  return () => clearTimeout(timer);
}
