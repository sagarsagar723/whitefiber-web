export function assetUrl(path) {
  if (!path || /^(https?:|data:|blob:)/.test(path)) return path;
  const cleanPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}
