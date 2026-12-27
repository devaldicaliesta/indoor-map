export function focusWhenLost(target: HTMLElement | null | undefined) {
  const active = document.activeElement;
  if (!target || (active && active !== document.body)) return;
  if (target.tabIndex < 0) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}
