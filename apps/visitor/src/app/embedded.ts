/** Peta dipasang di situs lain lewat iframe. */
export function embedded(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}
