/** Resolve a path inside /public respecting Vite's `base` setting. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
