/**
 * Copy text to the clipboard. Resolves `true` only when the browser really accepted it,
 * so the UI never shows "Copied!" for a copy that did not happen.
 *
 * 1. `navigator.clipboard.writeText()` — HTTPS (and localhost) in every current browser.
 * 2. `document.execCommand('copy')` — only as a fallback for contexts where the async API is
 *    missing or blocked (plain-HTTP preview on a LAN address, some in-app browsers).
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // permission denied / document not focused — try the legacy path below
  }
  return legacyCopy(text);
}

function legacyCopy(text: string): boolean {
  if (typeof document === 'undefined') return false;
  const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.setAttribute('aria-hidden', 'true');
  // off-screen, 16px so iOS does not zoom, fixed so nothing scrolls
  area.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0;font-size:16px;pointer-events:none';
  document.body.appendChild(area);
  let ok = false;
  try {
    area.focus({ preventScroll: true });
    area.select();
    area.setSelectionRange(0, text.length);
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  } finally {
    document.body.removeChild(area);
    previous?.focus({ preventScroll: true });
  }
  return ok;
}
