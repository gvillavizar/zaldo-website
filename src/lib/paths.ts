/** Prefix public assets with the Astro `base` (root on zal.do, `/zaldo-website/` on GitHub Pages). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return `${base}${path.replace(/^\//, '')}`;
}
