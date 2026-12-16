/** Prefix a public asset path with the GitHub Pages basePath when set. */
export function assetPath(path) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!path) return base || "/";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
